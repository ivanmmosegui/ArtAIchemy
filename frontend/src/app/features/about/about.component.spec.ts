import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { AboutComponent } from './about.component';

describe('AboutComponent', () => {
  let component: AboutComponent;
  let fixture: ComponentFixture<AboutComponent>;
  let element: HTMLElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AboutComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AboutComponent);
    component = fixture.componentInstance;
    element = fixture.nativeElement;
    fixture.detectChanges();
  });

  it('debería crear el componente correctamente', () => {
    expect(component).toBeTruthy();
  });

  it('debería tener un encabezado con el nombre "ArtAIchemy"', () => {
    const heading = element.querySelector('#about-title');
    expect(heading).toBeTruthy();
    expect(heading?.textContent).toContain('ArtAIchemy');
  });

  it('debería mostrar texto introductorio sobre la plataforma', () => {
    const introParagraph = element.querySelector('#about-intro-paragraph');
    const detailsParagraph = element.querySelector('#about-details-paragraph');
    
    expect(introParagraph).toBeTruthy();
    expect(detailsParagraph).toBeTruthy();
    expect(introParagraph?.textContent).toContain('ArtAIchemy es una plataforma');
    expect(detailsParagraph?.textContent).toContain('Desarrollado como Trabajo de Fin de Grado');
  });

  it('debería mostrar el logo de la Universidad de Oviedo', () => {
    const uniLogo = fixture.debugElement.query(By.css('#uniovi-logo'));
    expect(uniLogo).toBeTruthy();
    expect(uniLogo.nativeElement.src).toContain('assets/images/uniovi_logo.png');
    expect(uniLogo.nativeElement.alt).toBe('Logo de Universidad de Oviedo');
  });

  it('debería mostrar el logo de HP SCDS', () => {
    const hpLogo = fixture.debugElement.query(By.css('#hp-logo'));
    expect(hpLogo).toBeTruthy();
    expect(hpLogo.nativeElement.src).toContain('assets/images/hp_scds_logo.png');
    expect(hpLogo.nativeElement.alt).toBe('Logo de HP SCDS');
  });
});
