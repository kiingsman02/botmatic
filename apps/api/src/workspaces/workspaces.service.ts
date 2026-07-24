import {
  ConflictException,
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { prisma } from '@botmatic/database';
import { CreateWorkspaceDto } from './dto/create-workspace.dto';
import { UpdateWorkspaceDto } from './dto/update-workspace.dto';

@Injectable()
export class WorkspacesService {
  async create(
    userId: string,
    organizationId: string,
    dto: CreateWorkspaceDto,
  ) {
    await this.requireMembership(userId, organizationId);

    const slug = this.slugify(dto.slug ?? dto.name);

    const existing = await prisma.workspace.findUnique({
      where: {
        organizationId_slug: {
          organizationId,
          slug,
        },
      },
      select: {
        id: true,
      },
    });

    if (existing) {
      throw new ConflictException(
        'A workspace with this slug already exists in the organization',
      );
    }

    return prisma.workspace.create({
      data: {
        organizationId,
        name: dto.name,
        slug,
        description: dto.description || null,
      },
    });
  }

  async findAll(userId: string, organizationId: string) {
    await this.requireMembership(userId, organizationId);

    return prisma.workspace.findMany({
      where: {
        organizationId,
      },
      orderBy: {
        createdAt: 'asc',
      },
    });
  }

  async findOne(
    userId: string,
    organizationId: string,
    workspaceId: string,
  ) {
    await this.requireMembership(userId, organizationId);

    const workspace = await prisma.workspace.findFirst({
      where: {
        id: workspaceId,
        organizationId,
      },
    });

    if (!workspace) {
      throw new NotFoundException('Workspace not found');
    }

    return workspace;
  }

  async update(
    userId: string,
    organizationId: string,
    workspaceId: string,
    dto: UpdateWorkspaceDto,
  ) {
    await this.requireMembership(userId, organizationId);

    const workspace = await prisma.workspace.findFirst({
      where: {
        id: workspaceId,
        organizationId,
      },
    });

    if (!workspace) {
      throw new NotFoundException('Workspace not found');
    }

    const nextSlug =
      dto.slug !== undefined ? this.slugify(dto.slug) : undefined;

    if (nextSlug && nextSlug !== workspace.slug) {
      const duplicate = await prisma.workspace.findUnique({
        where: {
          organizationId_slug: {
            organizationId,
            slug: nextSlug,
          },
        },
        select: {
          id: true,
        },
      });

      if (duplicate) {
        throw new ConflictException(
          'A workspace with this slug already exists in the organization',
        );
      }
    }

    const data: {
      name?: string;
      slug?: string;
      description?: string | null;
    } = {};

    if (dto.name !== undefined) {
      data.name = dto.name;
    }

    if (nextSlug !== undefined) {
      data.slug = nextSlug;
    }

    if (dto.description !== undefined) {
      data.description = dto.description || null;
    }

    return prisma.workspace.update({
      where: {
        id: workspaceId,
      },
      data,
    });
  }

  private async requireMembership(
    userId: string,
    organizationId: string,
  ): Promise<void> {
    const membership = await prisma.membership.findUnique({
      where: {
        userId_organizationId: {
          userId,
          organizationId,
        },
      },
      select: {
        status: true,
      },
    });

    if (!membership || membership.status !== 'ACTIVE') {
      throw new ForbiddenException(
        'You do not have access to this organization',
      );
    }
  }

  private slugify(value: string): string {
    const slug = value
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '')
      .slice(0, 70);

    if (!slug) {
      throw new ConflictException(
        'Unable to generate a workspace slug from the supplied name',
      );
    }

    return slug;
  }
}
