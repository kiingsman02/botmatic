import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { randomBytes } from 'node:crypto';
import { prisma } from '@botmatic/database';
import { CreateOrganizationDto } from './dto/create-organization.dto';

@Injectable()
export class OrganizationsService {
  async create(userId: string, dto: CreateOrganizationDto) {
    const slug = await this.createAvailableSlug(dto.slug ?? dto.name);

    return prisma.organization.create({
      data: {
        name: dto.name,
        slug,
        description: dto.description || null,
        memberships: {
          create: {
            userId,
            role: 'OWNER',
            status: 'ACTIVE',
          },
        },
        workspaces: {
          create: {
            name: 'General',
            slug: 'general',
            description: 'Default organization workspace',
          },
        },
      },
      include: {
        workspaces: true,
        memberships: {
          where: {
            userId,
          },
          select: {
            id: true,
            role: true,
            status: true,
            createdAt: true,
          },
        },
      },
    });
  }

  async findAllForUser(userId: string) {
    return prisma.organization.findMany({
      where: {
        memberships: {
          some: {
            userId,
            status: 'ACTIVE',
          },
        },
      },
      include: {
        workspaces: {
          orderBy: {
            createdAt: 'asc',
          },
        },
        memberships: {
          where: {
            userId,
          },
          select: {
            id: true,
            role: true,
            status: true,
          },
        },
        _count: {
          select: {
            memberships: true,
            workspaces: true,
          },
        },
      },
      orderBy: {
        createdAt: 'desc',
      },
    });
  }

  async findOneForUser(userId: string, organizationId: string) {
    const organization = await prisma.organization.findFirst({
      where: {
        id: organizationId,
        memberships: {
          some: {
            userId,
            status: 'ACTIVE',
          },
        },
      },
      include: {
        workspaces: {
          orderBy: {
            createdAt: 'asc',
          },
        },
        memberships: {
          select: {
            id: true,
            userId: true,
            role: true,
            status: true,
            createdAt: true,
          },
          orderBy: {
            createdAt: 'asc',
          },
        },
        _count: {
          select: {
            memberships: true,
            workspaces: true,
          },
        },
      },
    });

    if (!organization) {
      throw new NotFoundException('Organization not found');
    }

    return organization;
  }

  private async createAvailableSlug(input: string): Promise<string> {
    const baseSlug = this.slugify(input);

    if (!baseSlug) {
      throw new ConflictException(
        'Unable to generate an organization slug from the supplied name',
      );
    }

    const existing = await prisma.organization.findUnique({
      where: {
        slug: baseSlug,
      },
      select: {
        id: true,
      },
    });

    if (!existing) {
      return baseSlug;
    }

    for (let attempt = 0; attempt < 5; attempt += 1) {
      const suffix = randomBytes(3).toString('hex');
      const candidate = `${baseSlug}-${suffix}`;

      const collision = await prisma.organization.findUnique({
        where: {
          slug: candidate,
        },
        select: {
          id: true,
        },
      });

      if (!collision) {
        return candidate;
      }
    }

    throw new ConflictException(
      'Unable to generate a unique organization slug',
    );
  }

  private slugify(value: string): string {
    return value
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '')
      .slice(0, 70);
  }
}
