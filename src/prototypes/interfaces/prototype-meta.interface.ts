export interface PrototypeMeta {
  name: string;
  createdAt: string;
  updatedAt: string;
  status: 'building' | 'ready' | 'error';
}
