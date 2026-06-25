import { Injectable } from '@angular/core';
import { Contact } from '../models/contact.model';

@Injectable({
  providedIn: 'root'
})
export class ContactService {

  private storageKey = 'contacts';

  getContacts(): Contact[] {
    return JSON.parse(localStorage.getItem(this.storageKey) || '[]');
  }

  addContact(contact: Contact) {
    const contacts = this.getContacts();
    contacts.push(contact);

    localStorage.setItem(
      this.storageKey,
      JSON.stringify(contacts)
    );
  }

  getContact(id:number){
    return this.getContacts().find(
      contact => contact.id === id
    );
  }

  updateContact(updatedContact: Contact){

    const contacts = this.getContacts().map(contact =>
      contact.id === updatedContact.id
      ? updatedContact
      : contact
    );

    localStorage.setItem(
      this.storageKey,
      JSON.stringify(contacts)
    );
  }

  deleteContact(id:number){

    const contacts =
      this.getContacts().filter(
        contact => contact.id !== id
      );

    localStorage.setItem(
      this.storageKey,
      JSON.stringify(contacts)
    );
  }
}