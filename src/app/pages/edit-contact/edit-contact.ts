import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  FormBuilder,
  FormGroup,
  Validators,
  ReactiveFormsModule
} from '@angular/forms';

import { ActivatedRoute, Router } from '@angular/router';

import { ContactService } from '../../services/contact.service';

@Component({
  selector: 'app-edit-contact',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule
  ],
  templateUrl: './edit-contact.html',
  styleUrls: ['./edit-contact.css']
})
export class EditContact implements OnInit {

  contactForm!: FormGroup;

  id!: number;

  genders = [
    'Male',
    'Female',
    'Other'
  ];

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private contactService: ContactService
  ) {}

  ngOnInit(): void {

    this.contactForm = this.fb.group({

      name: [
        '',
        Validators.required
      ],

      email: [
        '',
        [
          Validators.required,
          Validators.email
        ]
      ],

      phone: [
        '',
        [
          Validators.required,
          Validators.pattern('^[0-9]{10}$')
        ]
      ],

      gender: [
        '',
        Validators.required
      ],

      dob: [
        '',
        Validators.required
      ]

    });

    this.id = Number(
      this.route.snapshot.paramMap.get('id')
    );

    const contact =
      this.contactService.getContact(this.id);

    if (contact) {

      this.contactForm.patchValue({

        name: contact.name,
        email: contact.email,
        phone: contact.phone,
        gender: contact.gender,
        dob: contact.dob

      });

    }
  }

  updateContact() {

    if (this.contactForm.invalid) {

      this.contactForm.markAllAsTouched();

      return;
    }

    this.contactService.updateContact({

      id: this.id,

      name: this.contactForm.value.name,

      email: this.contactForm.value.email,

      phone: this.contactForm.value.phone,

      gender: this.contactForm.value.gender,

      dob: this.contactForm.value.dob

    });

    alert('Contact Updated Successfully');

    this.router.navigate(['/home']);
  }

  get f() {
    return this.contactForm.controls;
  }
}