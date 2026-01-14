import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HttpClientModule } from '@angular/common/http';
import { CommonModule } from '@angular/common';

import { HeadBar } from "./components/head-bar/head-bar";
import { SearchBarComponent } from './components/search-bar/search-bar';
import { BookListComponent } from './components/book-list/book-list';

import { BookService } from './services/book-service';
import { Subject, debounceTime, distinctUntilChanged, switchMap } from 'rxjs';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    RouterOutlet,
    HttpClientModule,
    HeadBar,
    SearchBarComponent,
    BookListComponent
  ],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class AppComponent {
  protected readonly title = signal('open-library-app');

  // Flux pour recherche en temps réel
  private titleSearch$ = new Subject<string>();
  private yearSearch$ = new Subject<number>();

  // Liste des livres affichés
  books: any[] = [];

  // États pour UX
  isLoading = false;
  noResults = false;

  constructor(private bookService: BookService) {
    // Recherche par titre
    this.titleSearch$
      .pipe(
        debounceTime(250),
        distinctUntilChanged(),
        switchMap((q) => {
          this.isLoading = true;
          this.noResults = false;
          return q ? this.bookService.searchBooksByTitle(q) : this.bookService.getBooks();
        })
      )
      .subscribe((data) => {
        this.books = data.docs ? data.docs : (data.works || []);
        this.isLoading = false;
        this.noResults = this.books.length === 0;
      });

    // Recherche par année
    this.yearSearch$
      .pipe(
        debounceTime(250),
        distinctUntilChanged(),
        switchMap((y) => {
          this.isLoading = true;
          this.noResults = false;
          return this.bookService.searchBooksByYear(y);
        })
      )
      .subscribe((data) => {
        this.books = data.docs ? data.docs : [];
        this.isLoading = false;
        this.noResults = this.books.length === 0;
      });
  }

  // Méthodes appelées par le composant search-bar
  handleTitleSearch(title: string) {
    this.titleSearch$.next(title);
  }

  handleYearSearch(year: number) {
    this.yearSearch$.next(year);
  }
}
