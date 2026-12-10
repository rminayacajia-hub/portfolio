// Manejador seguro de formulario de contacto
class ContactFormHandler {
  constructor() {
    this.form = document.getElementById('contactForm');
    this.submitBtn = document.getElementById('submitBtn');
    this.btnText = document.getElementById('btnText');
    this.btnLoading = document.getElementById('btnLoading');
    this.formMessage = document.getElementById('formMessage');
    
    this.init();
  }

  init() {
    // Validación en tiempo real
    this.form.addEventListener('input', (e) => this.validateField(e));
    this.form.addEventListener('blur', (e) => this.validateField(e));
    
    // Envío del formulario
    this.form.addEventListener('submit', (e) => this.handleSubmit(e));
    
    // CSRF protection - generar token
    this.csrfToken = this.generateCSRFToken();
    this.addCSRFToken();
  }

  validateField(event) {
    const field = event.target;
    const value = field.value.trim();
    
    // Validación básica
    if (!field.checkValidity()) {
      field.classList.add('invalid');
      field.classList.remove('valid');
      return false;
    }
    
    // Validaciones adicionales
    if (field.name === 'name') {
      if (value.length < 2 || value.length > 50) {
        this.showFieldError(field, 'El nombre debe tener entre 2 y 50 caracteres');
        return false;
      }
    }
    
    if (field.name === 'email') {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(value)) {
        this.showFieldError(field, 'Formato de email inválido');
        return false;
      }
    }
    
    if (field.name === 'message') {
      if (value.length < 10 || value.length > 500) {
        this.showFieldError(field, 'El mensaje debe tener entre 10 y 500 caracteres');
        return false;
      }
    }
    
    // Campo válido
    field.classList.remove('invalid');
    field.classList.add('valid');
    this.clearFieldError(field);
    return true;
  }

  showFieldError(field, message) {
    let errorElement = field.nextElementSibling;
    
    if (!errorElement || !errorElement.classList.contains('field-error')) {
      errorElement = document.createElement('div');
      errorElement.className = 'field-error';
      field.parentNode.insertBefore(errorElement, field.nextSibling);
    }
    
    errorElement.textContent = message;
    errorElement.style.display = 'block';
  }

  clearFieldError(field) {
    const errorElement = field.nextElementSibling;
    if (errorElement && errorElement.classList.contains('field-error')) {
      errorElement.style.display = 'none';
    }
  }

  async handleSubmit(event) {
    event.preventDefault();
    
    // Validar todos los campos
    const fields = this.form.querySelectorAll('input, textarea');
    let isValid = true;
    
    fields.forEach(field => {
      if (!this.validateField({ target: field })) {
        isValid = false;
      }
    });
    
    if (!isValid) {
      this.showMessage('Por favor, corrige los errores en el formulario', 'error');
      return;
    }
    
    // Mostrar estado de carga
    this.setLoadingState(true);
    
    try {
      // Obtener datos del formulario
      const formData = new FormData(this.form);
      const data = Object.fromEntries(formData);
      
      // Agregar CSRF token
      data._csrf = this.csrfToken;
      
      // Enviar datos al servidor
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-CSRF-Token': this.csrfToken
        },
        body: JSON.stringify(data),
        mode: 'cors',
        credentials: 'same-origin'
      });
      
      const result = await response.json();
      
      if (response.ok && result.success) {
        this.showMessage('¡Mensaje enviado correctamente! Te responderé pronto.', 'success');
        this.form.reset();
        this.clearAllErrors();
      } else {
        throw new Error(result.error || 'Error al enviar el mensaje');
      }
      
    } catch (error) {
      console.error('Error al enviar formulario:', error);
      this.showMessage(error.message || 'Error al enviar el mensaje. Intenta de nuevo.', 'error');
    } finally {
      this.setLoadingState(false);
    }
  }

  setLoadingState(loading) {
    if (loading) {
      this.submitBtn.disabled = true;
      this.btnText.style.display = 'none';
      this.btnLoading.style.display = 'inline';
    } else {
      this.submitBtn.disabled = false;
      this.btnText.style.display = 'inline';
      this.btnLoading.style.display = 'none';
    }
  }

  showMessage(message, type) {
    this.formMessage.textContent = message;
    this.formMessage.className = `form-message ${type}`;
    this.formMessage.style.display = 'block';
    
    // Ocultar después de 5 segundos
    setTimeout(() => {
      this.formMessage.style.display = 'none';
    }, 5000);
  }

  clearAllErrors() {
    const fields = this.form.querySelectorAll('input, textarea');
    fields.forEach(field => {
      field.classList.remove('invalid', 'valid');
      const errorElement = field.nextElementSibling;
      if (errorElement && errorElement.classList.contains('field-error')) {
        errorElement.style.display = 'none';
      }
    });
  }

  generateCSRFToken() {
    // Generar un token CSRF seguro
    const array = new Uint8Array(32);
    window.crypto.getRandomValues(array);
    return Array.from(array, byte => byte.toString(16).padStart(2, '0')).join('');
  }

  addCSRFToken() {
    // Agregar campo oculto CSRF al formulario
    const csrfInput = document.createElement('input');
    csrfInput.type = 'hidden';
    csrfInput.name = '_csrf';
    csrfInput.value = this.csrfToken;
    this.form.appendChild(csrfInput);
  }
}

// Inicializar cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', () => {
  new ContactFormHandler();
});