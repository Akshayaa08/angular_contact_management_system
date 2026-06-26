import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Contact } from '../../models/contact.model';
import { ContactService } from '../../services/contact.service';
@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink
  ],
  templateUrl: './home.html',
  styleUrls: ['./home.css']
})
export class Home implements OnInit {
  contacts: Contact[] = [];
  constructor(
    private contactService: ContactService
  ) {}
  ngOnInit(): void {
    this.loadContacts();
  }
  loadContacts(): void {
    this.contacts =
      this.contactService.getContacts();
    console.log(
      'Contacts Loaded:',
      this.contacts
    );
  }
  deleteContact(id: number): void {
    const confirmation = confirm(
      'Are you sure you want to delete this contact?'
    );
    if (confirmation) {
      this.contactService.deleteContact(id);
      this.loadContacts();
      alert('Contact Deleted Successfully');
    }
  }
}