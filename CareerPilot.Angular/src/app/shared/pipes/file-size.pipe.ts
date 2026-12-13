import { Pipe, PipeTransform } from '@angular/core';
import { formatBytes } from '../../core/utils/file-validation.util';

@Pipe({
  name: 'fileSize',
})
export class FileSizePipe implements PipeTransform {
  transform(bytes: number | null | undefined): string {
    return formatBytes(bytes);
  }
}
