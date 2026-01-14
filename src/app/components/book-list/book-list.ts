import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-book-list',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './book-list.html',
  styleUrls: ['./book-list.css']
})
export class BookListComponent {
  @Input() booksList: any[] = [];
  @Input() isLoading: boolean = false;

  getCoverId(book: any): number | null {
    return book.cover_id ?? book.cover_i ?? null;
  }

  getWorkId(book: any): string | null {
    const key: string = book.key;
    if (!key) return null;
    const parts = key.split('/');
    return parts.pop() || null;
  }

  getCoverUrl(coverId: number | null): string {
    return coverId ? `https://covers.openlibrary.org/b/id/${coverId}-M.jpg` : '';
  }
}
