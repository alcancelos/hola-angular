import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TarjetaPersona } from './tarjeta-persona';

describe('TarjetaPersona', () => {
  let component: TarjetaPersona;
  let fixture: ComponentFixture<TarjetaPersona>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TarjetaPersona],
    }).compileComponents();

    fixture = TestBed.createComponent(TarjetaPersona);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
