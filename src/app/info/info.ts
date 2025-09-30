import { Component } from '@angular/core';

@Component({
  standalone: true,
  selector: 'app-info',
  templateUrl: './info.html',
  styleUrl: './info.scss'
})
export class Info {
  lightboxSrc: string = '';
  lightboxCaption: string = '';
  isOpen: boolean = false;

  openLightbox(event: Event) {
    const img = event.target as HTMLImageElement;
    this.lightboxSrc = img.src;
    this.lightboxCaption = img.alt;
    (document.getElementById('lightbox') as HTMLElement).style.display = 'block';
  }

  closeLightbox() {
    (document.getElementById('lightbox') as HTMLElement).style.display = 'none';
  }
}
