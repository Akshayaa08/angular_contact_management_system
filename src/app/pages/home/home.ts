import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

import { Contact } from '../../models/contact.model';
import { ContactService } from '../../services/contact.service';

@Component({
  selector: 'app-home',
  imports: [CommonModule, RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home {

  contacts: Contact[] = [];

  constructor(
    private contactService: ContactService
  ){}

  ngOnInit(){
    this.loadContacts();
  }

  loadContacts(){
    this.contacts =
      this.contactService.getContacts();
  }

  deleteContact(id:number){

    const confirmation =
      confirm(
        'Are you sure you want to delete this contact?'
      );

    if(confirmation){

      this.contactService.deleteContact(id);

      this.loadContacts();
    }
  }
}