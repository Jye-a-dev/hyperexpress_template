export interface ExampleItem {
  id: string;
  title: string;
  description: string | null;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface CreateExampleInput {
  title: string;
  description?: string | null;
  isActive?: boolean;
}

export interface UpdateExampleInput {
  title?: string;
  description?: string | null;
  isActive?: boolean;
}

export interface ListExamplesQuery {
  search?: string;
  isActive?: boolean;
  page: number;
  limit: number;
}

export interface PaginatedExamples {
  items: ExampleItem[];
  total: number;
  page: number;
  limit: number;
}
