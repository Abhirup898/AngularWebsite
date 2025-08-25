import { Component } from '@angular/core';
import { FileManagerComponent } from './file-manager/file-manager';

@Component({
  selector: 'app-root',
  template: `
    <div class="app-container">
      <app-file-manager></app-file-manager>
    </div>
  `,
  imports: [FileManagerComponent],
  standalone: true,
  styles: [`
    .app-container {
      min-height: 100vh;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    }

    /* Global reset and base styles */
    * {
      box-sizing: border-box;
    }

    body {
      margin: 0;
      padding: 0;
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
    }
  `]
})
export class AppComponent {
  title = 'file-manager-app';
}