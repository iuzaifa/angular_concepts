import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Playes } from './playes';

describe('Playes', () => {
  let component: Playes;
  let fixture: ComponentFixture<Playes>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Playes],
    }).compileComponents();

    fixture = TestBed.createComponent(Playes);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
