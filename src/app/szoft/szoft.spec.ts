import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Szoft } from './szoft';

describe('Szoft', () => {
  let component: Szoft;
  let fixture: ComponentFixture<Szoft>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Szoft]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Szoft);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
