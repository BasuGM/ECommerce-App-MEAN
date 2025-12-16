import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { UserService } from '../../services/user.service';
import { User } from '../../models/auth.model';

@Component({
  selector: 'app-edit-user-modal',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './edit-user-modal.component.html',
  styleUrls: ['./edit-user-modal.component.css']
})
export class EditUserModalComponent implements OnInit {
  @Input() user!: User;
  @Output() close = new EventEmitter<void>();
  @Output() userUpdated = new EventEmitter<void>();

  roles = ['user', 'admin'];

  editUser = {
    username: '',
    email: '',
    role: 'user'
  };

  loading = false;
  error = '';
  success = false;

  constructor(private userService: UserService) {}

  ngOnInit() {
    this.editUser = {
      username: this.user.username,
      email: this.user.email,
      role: this.user.role
    };
  }

  onSubmit() {
    if (!this.validateForm()) {
      return;
    }

    this.loading = true;
    this.error = '';
    this.success = false;

    this.userService.updateUser(this.user.id, this.editUser).subscribe({
      next: (response) => {
        this.loading = false;
        this.success = true;
        setTimeout(() => {
          this.userUpdated.emit();
        }, 1000);
      },
      error: (err) => {
        this.loading = false;
        this.error = err.error?.message || 'Failed to update user. Please try again.';
        console.error('Error updating user:', err);
      }
    });
  }

  validateForm(): boolean {
    if (!this.editUser.username || !this.editUser.email) {
      this.error = 'Please fill in all required fields.';
      return false;
    }
    if (this.editUser.username.length < 3) {
      this.error = 'Username must be at least 3 characters.';
      return false;
    }
    return true;
  }

  closeModal() {
    this.close.emit();
  }

  onBackdropClick(event: MouseEvent) {
    if (event.target === event.currentTarget) {
      this.closeModal();
    }
  }
}
