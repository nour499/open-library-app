import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { BookService } from '../../services/book-service';
import { HttpClientModule } from '@angular/common/http';

@Component({
  selector: 'app-book-details',
  standalone: true,
  imports: [CommonModule, HttpClientModule],
  templateUrl: './book-details.html',
  styleUrls: ['./book-details.css']
})
export class BookDetailsComponent implements OnInit {
  bookId: string = '';
  book: any;

  constructor(private route: ActivatedRoute, private bookService: BookService) {}

  ngOnInit(): void {
  this.route.paramMap.subscribe(params => {
    this.bookId = params.get('id') || '';
    if (this.bookId) {
      this.bookService.getBookById(this.bookId).subscribe(data => {
        this.book = data;
      });
    }
  });
}

}
