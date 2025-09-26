import { Component } from '@angular/core';
import {TranslatePipe} from '@ngx-translate/core';
import { MatButton } from '@angular/material/button';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  imports: [TranslatePipe, MatButton, RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home {

    options=[
    {link:'/cards', label:'home.go-to-cards'},
  ]
}