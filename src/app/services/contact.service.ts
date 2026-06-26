import { Injectable } from '@angular/core';
@Injectable({
  providedIn: 'root'
})
export class ContactService {
  private storageKey = 'contacts';
  getContacts() {
    return JSON.parse(
      localStorage.getItem(this.storageKey) || '[]'
    );
  }
  addContact(contact: any) {
    const contacts = this.getContacts();
    contacts.push(contact);
    localStorage.setItem(
      this.storageKey,
      JSON.stringify(contacts)
    );
  }
  getContact(id: number) {
    return this.getContacts().find(
      (c: any) => c.id === id
    );
  }
  updateContact(updatedContact: any) {
    const contacts = this.getContacts();
    const index = contacts.findIndex(
      (c: any) => c.id === updatedContact.id
    );
    if (index !== -1) {
      contacts[index] = updatedContact;
      localStorage.setItem(
        this.storageKey,
        JSON.stringify(contacts)
      );
    }
  }
  deleteContact(id: number) {
    const contacts = this.getContacts().filter(
      (c: any) => c.id !== id
    );
    localStorage.setItem(
      this.storageKey,
      JSON.stringify(contacts)
    );
  }
}