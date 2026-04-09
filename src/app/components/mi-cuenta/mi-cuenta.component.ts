import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DataService } from '../../services/data.service';

@Component({
  selector: 'app-mi-cuenta',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './mi-cuenta.component.html',
  styleUrls: ['../navbar/navbar.css', 'mi-cuenta.component.css']
})
export class MiCuentaComponent implements OnInit {
  seccionActiva = 'perfil';
  
  // Data from service
  pedidos: any[] = [];
  favoritos: any[] = [];
  direcciones: any[] = [];
  metodosPago: any[] = [];
  perfil: any = {};
  
  // Edit mode
  editMode = false;
  editingProfile: any = {};
  
  // New address/payment form
  showAddressForm = false;
  showPaymentForm = false;
  newAddress: any = { nombre: '', direccion: '', ciudad: '', telefono: '', principal: false };
  newPayment: any = { tipo: 'Tarjeta', marca: '', ultimosDigitos: '', expira: '', principal: false };
  
  // Delete confirmation
  deleteConfirm: any = null;

  secciones = [
    { id: 'perfil', nombre: 'Mi Perfil', icono: '👤' },
    { id: 'pedidos', nombre: 'Mis Pedidos', icono: '📦' },
    { id: 'favoritos', nombre: 'Mis Favoritos', icono: '❤️' },
    { id: 'direcciones', nombre: 'Direcciones', icono: '📍' },
    { id: 'pagos', nombre: 'Métodos de Pago', icono: '💳' },
    { id: 'configuracion', nombre: 'Configuración', icono: '⚙️' }
  ];

  constructor(private dataService: DataService) {}

  ngOnInit() {
    this.loadData();
  }

  loadData() {
    this.pedidos = this.dataService.getOrders();
    this.favoritos = this.dataService.getFavorites();
    this.direcciones = this.dataService.getAddresses();
    this.metodosPago = this.dataService.getPayments();
    this.perfil = this.dataService.getProfile();
  }

  seleccionarSeccion(seccion: string) {
    this.seccionActiva = seccion;
    this.editMode = false;
    this.showAddressForm = false;
    this.showPaymentForm = false;
    this.deleteConfirm = null;
  }

  formatPrice(value: number): string {
    return this.dataService.formatPrice(value);
  }

  getBadgeClass(estado: string): string {
    switch(estado) {
      case 'Entregado': return 'badge-verde';
      case 'Enviado': return 'badge-azul';
      case 'Procesando': return 'badge-amarillo';
      default: return '';
    }
  }

  // ==================== PROFILE ====================
  toggleEditProfile() {
    if (this.editMode) {
      // Save changes
      this.dataService.updateProfile(this.editingProfile);
      this.perfil = { ...this.editingProfile };
    } else {
      // Start editing
      this.editingProfile = { ...this.perfil };
    }
    this.editMode = !this.editMode;
  }

  // ==================== FAVORITES ====================
  removeFromFavorites(producto: any) {
    this.dataService.removeFromFavorites(producto.id);
    this.loadData();
  }

  addToCart(producto: any) {
    this.dataService.addToCart(producto);
    alert(`¡${producto.nombre} agregado al carrito!`);
  }

  // ==================== ADDRESSES ====================
  toggleAddressForm() {
    this.showAddressForm = !this.showAddressForm;
    if (this.showAddressForm) {
      this.newAddress = { nombre: '', direccion: '', ciudad: '', telefono: '', principal: false };
    }
  }

  saveNewAddress() {
    if (this.newAddress.nombre && this.newAddress.direccion && this.newAddress.ciudad) {
      this.dataService.addAddress(this.newAddress);
      this.loadData();
      this.showAddressForm = false;
      this.newAddress = { nombre: '', direccion: '', ciudad: '', telefono: '', principal: false };
    }
  }

  deleteAddress(id: number) {
    this.dataService.deleteAddress(id);
    this.deleteConfirm = null;
    this.loadData();
  }

  // ==================== PAYMENTS ====================
  togglePaymentForm() {
    this.showPaymentForm = !this.showPaymentForm;
    if (this.showPaymentForm) {
      this.newPayment = { tipo: 'Tarjeta', marca: '', ultimosDigitos: '', expira: '', principal: false };
    }
  }

  saveNewPayment() {
    if (this.newPayment.marca && this.newPayment.ultimosDigitos && this.newPayment.expira) {
      this.dataService.addPayment(this.newPayment);
      this.loadData();
      this.showPaymentForm = false;
      this.newPayment = { tipo: 'Tarjeta', marca: '', ultimosDigitos: '', expira: '', principal: false };
    }
  }

  deletePayment(id: number) {
    this.dataService.deletePayment(id);
    this.deleteConfirm = null;
    this.loadData();
  }

  // ==================== LOGOUT ====================
  logout() {
    if (confirm('¿Estás seguro de que quieres cerrar sesión?')) {
      // In a real app, this would call a logout API
      window.location.href = '/';
    }
  }
}
