/// <reference types="jasmine" />

import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HttpClientTestingModule } from '@angular/common/http/testing';

import { DeviceSelectorComponent } from './device-selector.component';

describe('DeviceSelectorComponent', () => {
  let component: DeviceSelectorComponent;

  let fixture: ComponentFixture<DeviceSelectorComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [DeviceSelectorComponent],

      imports: [HttpClientTestingModule],
    }).compileComponents();

    fixture = TestBed.createComponent(DeviceSelectorComponent);

    component = fixture.componentInstance;

    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
