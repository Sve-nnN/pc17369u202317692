import { Component, input } from '@angular/core';
import { ResourceItem } from '../card/card';
import { Resource } from '../../../infrastructure/resource.entity';
import { resources } from '../../../infrastructure/resource-builder';
import { TranslatePipe } from '@ngx-translate/core';

@Component({
  selector: 'app-cards',
  imports: [
    ResourceItem,
    TranslatePipe
  ],
  templateUrl: './cards.html',
  styleUrl: './cards.css'
})
export class Cards {
  resourcesList = resources;

}
