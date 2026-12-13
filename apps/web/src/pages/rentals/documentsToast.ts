// Báo kết quả tự sinh văn bản (hợp đồng, biên bản có chữ ký) sau khi giao xe / quyết toán.
import { toast } from 'sonner';
import type { TemplateKind } from '@shared/constants';

export interface AutoDocuments {
  created: { id: number; kind: TemplateKind; name: string; pdf: boolean }[];
  errors: string[];
}

export function toastDocuments(done: string, docs: AutoDocuments | undefined) {
  const made = docs?.created ?? [];
  const errors = docs?.errors ?? [];
  const names = made.map((x) => x.name.toLowerCase()).join(', ');
  if (errors.length) {
    toast.warning(`${done}. ${made.length ? `Đã tạo ${names}; ` : ''}chưa tạo được: ${errors.join('; ')} — bấm tạo lại ở mục Hợp đồng & biên bản.`, { duration: 12_000 });
  } else if (made.length) {
    const noPdf = made.some((x) => !x.pdf);
    toast.success(`${done} · đã tạo ${names}${noPdf ? ' (file Word, chưa có PDF)' : ''}`, { duration: 6_000 });
  } else {
    toast.success(done);
  }
}
