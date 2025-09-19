export interface Paging {
  page: number;
  limit: number;
  sort: string;
  order: 'asc' | 'desc';
}

export interface PagingTyped<T> extends Paging {
  sort: keyof T & string;
}
