import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface FileItem {
  id: number;
  name: string;
  size: string;
  type: string;
  lastModified: Date;
  icon: string;
}

@Component({
  selector: 'app-file-manager',
  templateUrl: './file-manager.html',
  styleUrls: ['./file-manager.css'],
  standalone: true,
  imports: [CommonModule,FormsModule]
})
export class FileManagerComponent implements OnInit {
  // Hardcoded dataset with 50+ files to demonstrate pagination
  Math = Math;
  private allFiles: FileItem[] = [
    { id: 1, name: 'project-proposal.pdf', size: '2.3 MB', type: 'PDF', lastModified: new Date('2024-01-15'), icon: '📄' },
    { id: 2, name: 'budget-2024.xlsx', size: '1.8 MB', type: 'Excel', lastModified: new Date('2024-01-14'), icon: '📊' },
    { id: 3, name: 'presentation.pptx', size: '5.2 MB', type: 'PowerPoint', lastModified: new Date('2024-01-13'), icon: '📈' },
    { id: 4, name: 'meeting-notes.docx', size: '456 KB', type: 'Word', lastModified: new Date('2024-01-12'), icon: '📝' },
    { id: 5, name: 'logo-design.png', size: '890 KB', type: 'Image', lastModified: new Date('2024-01-11'), icon: '🖼️' },
    { id: 6, name: 'client-data.csv', size: '2.1 MB', type: 'CSV', lastModified: new Date('2024-01-10'), icon: '📋' },
    { id: 7, name: 'backup-script.sh', size: '12 KB', type: 'Script', lastModified: new Date('2024-01-09'), icon: '⚙️' },
    { id: 8, name: 'team-photo.jpg', size: '3.4 MB', type: 'Image', lastModified: new Date('2024-01-08'), icon: '📸' },
    { id: 9, name: 'invoice-template.pdf', size: '234 KB', type: 'PDF', lastModified: new Date('2024-01-07'), icon: '🧾' },
    { id: 10, name: 'website-mockup.psd', size: '15.6 MB', type: 'Photoshop', lastModified: new Date('2024-01-06'), icon: '🎨' },
    { id: 11, name: 'database-schema.sql', size: '45 KB', type: 'SQL', lastModified: new Date('2024-01-05'), icon: '🗄️' },
    { id: 12, name: 'user-manual.pdf', size: '1.9 MB', type: 'PDF', lastModified: new Date('2024-01-04'), icon: '📖' },
    { id: 13, name: 'sales-report.xlsx', size: '987 KB', type: 'Excel', lastModified: new Date('2024-01-03'), icon: '💹' },
    { id: 14, name: 'video-tutorial.mp4', size: '125 MB', type: 'Video', lastModified: new Date('2024-01-02'), icon: '🎥' },
    { id: 15, name: 'config-settings.json', size: '8 KB', type: 'JSON', lastModified: new Date('2024-01-01'), icon: '⚙️' },
    { id: 16, name: 'annual-report.pdf', size: '4.7 MB', type: 'PDF', lastModified: new Date('2023-12-31'), icon: '📊' },
    { id: 17, name: 'employee-list.xlsx', size: '678 KB', type: 'Excel', lastModified: new Date('2023-12-30'), icon: '👥' },
    { id: 18, name: 'marketing-plan.pptx', size: '6.3 MB', type: 'PowerPoint', lastModified: new Date('2023-12-29'), icon: '📢' },
    { id: 19, name: 'contract-draft.docx', size: '245 KB', type: 'Word', lastModified: new Date('2023-12-28'), icon: '📋' },
    { id: 20, name: 'product-catalog.pdf', size: '8.9 MB', type: 'PDF', lastModified: new Date('2023-12-27'), icon: '🛍️' },
    { id: 21, name: 'architecture-diagram.png', size: '1.2 MB', type: 'Image', lastModified: new Date('2023-12-26'), icon: '🏗️' },
    { id: 22, name: 'inventory-data.csv', size: '567 KB', type: 'CSV', lastModified: new Date('2023-12-25'), icon: '📦' },
    { id: 23, name: 'deployment-guide.md', size: '23 KB', type: 'Markdown', lastModified: new Date('2023-12-24'), icon: '📝' },
    { id: 24, name: 'company-logo.svg', size: '45 KB', type: 'SVG', lastModified: new Date('2023-12-23'), icon: '🎨' },
    { id: 25, name: 'performance-metrics.xlsx', size: '1.3 MB', type: 'Excel', lastModified: new Date('2023-12-22'), icon: '📈' },
    { id: 26, name: 'api-documentation.pdf', size: '2.8 MB', type: 'PDF', lastModified: new Date('2023-12-21'), icon: '📚' },
    { id: 27, name: 'client-feedback.docx', size: '189 KB', type: 'Word', lastModified: new Date('2023-12-20'), icon: '💬' },
    { id: 28, name: 'prototype-demo.mp4', size: '67 MB', type: 'Video', lastModified: new Date('2023-12-19'), icon: '🎬' },
    { id: 29, name: 'security-audit.pdf', size: '3.1 MB', type: 'PDF', lastModified: new Date('2023-12-18'), icon: '🔒' },
    { id: 30, name: 'brand-guidelines.pdf', size: '12.4 MB', type: 'PDF', lastModified: new Date('2023-12-17'), icon: '🎨' },
    { id: 31, name: 'quarterly-review.pptx', size: '7.8 MB', type: 'PowerPoint', lastModified: new Date('2023-12-16'), icon: '📊' },
    { id: 32, name: 'project-timeline.xlsx', size: '423 KB', type: 'Excel', lastModified: new Date('2023-12-15'), icon: '📅' },
    { id: 33, name: 'technical-specs.docx', size: '678 KB', type: 'Word', lastModified: new Date('2023-12-14'), icon: '🔧' },
    { id: 34, name: 'wireframes.png', size: '2.1 MB', type: 'Image', lastModified: new Date('2023-12-13'), icon: '📐' },
    { id: 35, name: 'test-results.csv', size: '345 KB', type: 'CSV', lastModified: new Date('2023-12-12'), icon: '🧪' },
    { id: 36, name: 'backup-20231211.zip', size: '156 MB', type: 'Archive', lastModified: new Date('2023-12-11'), icon: '📦' },
    { id: 37, name: 'training-material.pdf', size: '9.7 MB', type: 'PDF', lastModified: new Date('2023-12-10'), icon: '🎓' },
    { id: 38, name: 'customer-survey.xlsx', size: '789 KB', type: 'Excel', lastModified: new Date('2023-12-09'), icon: '📋' },
    { id: 39, name: 'release-notes.md', size: '34 KB', type: 'Markdown', lastModified: new Date('2023-12-08'), icon: '📝' },
    { id: 40, name: 'license-agreement.pdf', size: '456 KB', type: 'PDF', lastModified: new Date('2023-12-07'), icon: '📜' },
    { id: 41, name: 'system-logs.txt', size: '2.3 MB', type: 'Text', lastModified: new Date('2023-12-06'), icon: '📄' },
    { id: 42, name: 'ui-components.sketch', size: '18.9 MB', type: 'Sketch', lastModified: new Date('2023-12-05'), icon: '🎨' },
    { id: 43, name: 'milestone-tracker.xlsx', size: '567 KB', type: 'Excel', lastModified: new Date('2023-12-04'), icon: '🎯' },
    { id: 44, name: 'compliance-report.pdf', size: '4.2 MB', type: 'PDF', lastModified: new Date('2023-12-03'), icon: '✅' },
    { id: 45, name: 'workflow-diagram.png', size: '1.8 MB', type: 'Image', lastModified: new Date('2023-12-02'), icon: '🔄' },
    { id: 46, name: 'financial-forecast.xlsx', size: '1.1 MB', type: 'Excel', lastModified: new Date('2023-12-01'), icon: '💰' },
    { id: 47, name: 'team-structure.pptx', size: '3.9 MB', type: 'PowerPoint', lastModified: new Date('2023-11-30'), icon: '🏢' },
    { id: 48, name: 'quality-metrics.csv', size: '234 KB', type: 'CSV', lastModified: new Date('2023-11-29'), icon: '⭐' },
    { id: 49, name: 'deployment-log.txt', size: '89 KB', type: 'Text', lastModified: new Date('2023-11-28'), icon: '🚀' },
    { id: 50, name: 'user-feedback.json', size: '145 KB', type: 'JSON', lastModified: new Date('2023-11-27'), icon: '💭' },
    { id: 51, name: 'final-presentation.pptx', size: '11.2 MB', type: 'PowerPoint', lastModified: new Date('2023-11-26'), icon: '🎯' },
    { id: 52, name: 'database-backup.sql', size: '45.7 MB', type: 'SQL', lastModified: new Date('2023-11-25'), icon: '💾' }
  ];

  files: FileItem[] = [];
  filteredFiles: FileItem[] = [];
  currentPage: number = 1;
  itemsPerPage: number = 10;
  totalPages: number = 0;
  totalItems: number = 0;
  searchTerm: string = '';
  sortBy: string = 'name';
  sortDirection: 'asc' | 'desc' = 'asc';
  selectedFiles: Set<number> = new Set();

  // Pagination display options
  pageNumbers: number[] = [];
  showFirstLast: boolean = true;
  maxVisiblePages: number = 5;

  ngOnInit() {
    this.files = [...this.allFiles];
    this.applyFiltersAndSort();
  }

  // Search functionality
  onSearch() {
    this.currentPage = 1;
    this.applyFiltersAndSort();
  }

  // Clear search
  clearSearch() {
    this.searchTerm = '';
    this.onSearch();
  }

  // Sorting functionality
  sort(column: string) {
    if (this.sortBy === column) {
      this.sortDirection = this.sortDirection === 'asc' ? 'desc' : 'asc';
    } else {
      this.sortBy = column;
      this.sortDirection = 'asc';
    }
    this.applyFiltersAndSort();
  }

  // Apply filters and sorting
  applyFiltersAndSort() {
    let filtered = [...this.files];

    // Apply search filter
    if (this.searchTerm.trim()) {
      filtered = filtered.filter(file =>
        file.name.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
        file.type.toLowerCase().includes(this.searchTerm.toLowerCase())
      );
    }

    // Apply sorting
    filtered.sort((a, b) => {
      let comparison = 0;
      switch (this.sortBy) {
        case 'name':
          comparison = a.name.localeCompare(b.name);
          break;
        case 'size':
          comparison = this.compareSizes(a.size, b.size);
          break;
        case 'type':
          comparison = a.type.localeCompare(b.type);
          break;
        case 'lastModified':
          comparison = a.lastModified.getTime() - b.lastModified.getTime();
          break;
      }
      return this.sortDirection === 'asc' ? comparison : -comparison;
    });

    this.filteredFiles = filtered;
    this.totalItems = filtered.length;
    this.totalPages = Math.ceil(this.totalItems / this.itemsPerPage);
    this.updatePageNumbers();
  }

  // Compare file sizes for sorting
  compareSizes(sizeA: string, sizeB: string): number {
    const getSizeInBytes = (size: string): number => {
      const units = { 'KB': 1024, 'MB': 1024 * 1024, 'GB': 1024 * 1024 * 1024 };
      const match = size.match(/^([\d.]+)\s*(KB|MB|GB)$/);
      if (!match) return 0;
      const [, num, unit] = match;
      return parseFloat(num) * (units[unit as keyof typeof units] || 1);
    };
    return getSizeInBytes(sizeA) - getSizeInBytes(sizeB);
  }

  // Get current page items
  getCurrentPageItems(): FileItem[] {
    const start = (this.currentPage - 1) * this.itemsPerPage;
    const end = start + this.itemsPerPage;
    return this.filteredFiles.slice(start, end);
  }

  // Pagination methods
  goToPage(page: number) {
    if (page >= 1 && page <= this.totalPages) {
      this.currentPage = page;
    }
  }

  goToPreviousPage() {
    if (this.currentPage > 1) {
      this.currentPage--;
    }
  }

  goToNextPage() {
    if (this.currentPage < this.totalPages) {
      this.currentPage++;
    }
  }

  goToFirstPage() {
    this.currentPage = 1;
  }

  goToLastPage() {
    this.currentPage = this.totalPages;
  }

  // Update visible page numbers for pagination
  updatePageNumbers() {
    const pages: number[] = [];
    const half = Math.floor(this.maxVisiblePages / 2);
    let start = Math.max(1, this.currentPage - half);
    let end = Math.min(this.totalPages, start + this.maxVisiblePages - 1);
    
    if (end - start + 1 < this.maxVisiblePages) {
      start = Math.max(1, end - this.maxVisiblePages + 1);
    }
    
    for (let i = start; i <= end; i++) {
      pages.push(i);
    }
    
    this.pageNumbers = pages;
  }

  // File selection methods
  toggleFileSelection(fileId: number) {
    if (this.selectedFiles.has(fileId)) {
      this.selectedFiles.delete(fileId);
    } else {
      this.selectedFiles.add(fileId);
    }
  }

  selectAllOnCurrentPage() {
    const currentItems = this.getCurrentPageItems();
    const allSelected = currentItems.every(file => this.selectedFiles.has(file.id));
    
    if (allSelected) {
      currentItems.forEach(file => this.selectedFiles.delete(file.id));
    } else {
      currentItems.forEach(file => this.selectedFiles.add(file.id));
    }
  }

  clearAllSelections() {
    this.selectedFiles.clear();
  }

  // Utility methods
  formatDate(date: Date): string {
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  }

  getSelectedCount(): number {
    return this.selectedFiles.size;
  }

  isAllCurrentPageSelected(): boolean {
    const currentItems = this.getCurrentPageItems();
    return currentItems.length > 0 && currentItems.every(file => this.selectedFiles.has(file.id));
  }

  changeItemsPerPage(newSize: number) {
    this.itemsPerPage = newSize;
    this.currentPage = 1;
    this.applyFiltersAndSort();
  }
}