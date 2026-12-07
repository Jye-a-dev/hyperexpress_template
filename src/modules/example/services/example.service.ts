import { randomUUID } from 'node:crypto';
import { NotFoundError } from '@/common/errors/app-error';
import type {
  CreateExampleInput,
  ExampleItem,
  ListExamplesQuery,
  PaginatedExamples,
  UpdateExampleInput,
} from '@/modules/example/types/example.types';

const nowIso = new Date().toISOString();
const seedId = randomUUID();

const examples = new Map<string, ExampleItem>([
  [
    seedId,
    {
      id: seedId,
      title: 'Welcome to HyperExpress',
      description: 'Initial seeded example item',
      isActive: true,
      createdAt: nowIso,
      updatedAt: nowIso,
    },
  ],
]);

export const exampleService = {
  list(query: ListExamplesQuery): PaginatedExamples {
    let items = Array.from(examples.values());

    if (query.search) {
      const needle = query.search.toLowerCase();
      items = items.filter(
        (item) =>
          item.title.toLowerCase().includes(needle) ||
          (item.description?.toLowerCase().includes(needle) ?? false),
      );
    }

    if (query.isActive !== undefined) {
      items = items.filter((item) => item.isActive === query.isActive);
    }

    const total = items.length;
    const offset = (query.page - 1) * query.limit;
    const paginated = items.slice(offset, offset + query.limit);

    return {
      items: paginated,
      total,
      page: query.page,
      limit: query.limit,
    };
  },

  getById(id: string): ExampleItem {
    const item = examples.get(id);
    if (!item) {
      throw new NotFoundError(`Example with id "${id}" not found`);
    }
    return item;
  },

  create(input: CreateExampleInput): ExampleItem {
    const timestamp = new Date().toISOString();
    const item: ExampleItem = {
      id: randomUUID(),
      title: input.title,
      description: input.description ?? null,
      isActive: input.isActive ?? true,
      createdAt: timestamp,
      updatedAt: timestamp,
    };

    examples.set(item.id, item);
    return item;
  },

  update(id: string, input: UpdateExampleInput): ExampleItem {
    const existing = this.getById(id);
    const updated: ExampleItem = {
      ...existing,
      ...(input.title !== undefined ? { title: input.title } : {}),
      ...(input.description !== undefined ? { description: input.description } : {}),
      ...(input.isActive !== undefined ? { isActive: input.isActive } : {}),
      updatedAt: new Date().toISOString(),
    };

    examples.set(id, updated);
    return updated;
  },

  remove(id: string): { id: string } {
    const deleted = examples.delete(id);
    if (!deleted) {
      throw new NotFoundError(`Example with id "${id}" not found`);
    }
    return { id };
  },
};
