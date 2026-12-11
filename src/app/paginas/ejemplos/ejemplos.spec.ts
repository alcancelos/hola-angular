import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Ejemplos } from './ejemplos';

describe('Ejemplos', () => {
  let component: Ejemplos;
  let fixture: ComponentFixture<Ejemplos>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Ejemplos],
    }).compileComponents();

    fixture = TestBed.createComponent(Ejemplos);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
