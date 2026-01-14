import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-search-bar',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './search-bar.html',
  styleUrls: ['./search-bar.css']
})
export class SearchBarComponent {
  titleQuery = '';
  yearQuery: number | null = null;

  @Output() searchByTitle = new EventEmitter<string>();
  @Output() searchByYear = new EventEmitter<number>();

  onTitleChange(value: string) {
    this.titleQuery = value;
    this.searchByTitle.emit(value.trim());
  }

  onYearChange(value: number | null) {
    this.yearQuery = value;
    if (value !== null) this.searchByYear.emit(value);
  }
}
