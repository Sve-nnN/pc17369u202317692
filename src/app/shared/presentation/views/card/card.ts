import {Component, inject, input} from '@angular/core';
import {MatSnackBar} from '@angular/material/snack-bar';
import {Resource} from '../../../infrastructure/resource.entity';
import {
  MatCard, MatCardActions,
  MatCardContent,
  MatCardHeader,
  MatCardSubtitle,
  MatCardTitle,
  MatCardTitleGroup
} from '@angular/material/card';
import {DatePipe} from '@angular/common';
import {MatButton, MatIconButton} from '@angular/material/button';
import {TranslatePipe} from '@ngx-translate/core';
import {MatIcon} from '@angular/material/icon';


@Component({
  selector: 'app-article-item',
  imports: [
    MatCard,
    MatCardHeader,
    MatCardTitleGroup,
    MatCardTitle,
    MatCardSubtitle,
    DatePipe,
    MatCardContent,
    MatCardActions,
    MatButton,
    TranslatePipe,
    MatIconButton,
    MatIcon
  ],
  templateUrl: './card.html',
  styleUrl: './card.css'
})
export class ResourceItem {
  private snackBar = inject(MatSnackBar);
  resource = input.required<Resource>();

  async shareResource() {
    const resourceShareInfo = {
      title: this.resource()?.description,
      url: this.resource()?.url
    };

    if (navigator.share) {
      try {
        await navigator.share(resourceShareInfo);
        this.snackBar.open('Resource shared successfully!', 'Close', { duration: 3000 });
      } catch (error) {
        this.snackBar.open('Sharing failed.', 'Close', { duration: 3000 });
      }
    } else {
      try {
        if (resourceShareInfo.url) {
          await navigator.clipboard.writeText(resourceShareInfo.url);
          this.snackBar.open('Resource URL copied to clipboard!', 'Close', { duration: 3000 });
        }
      } catch (error) {
        this.snackBar.open('Failed to copy URL.', 'Close', { duration: 3000 });
      }
    }
  }


}