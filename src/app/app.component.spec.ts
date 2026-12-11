import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { Capacitor } from '@capacitor/core';
import { SplashScreen } from '@capacitor/splash-screen';
import { Platform } from '@ionic/angular';
import { of } from 'rxjs';

import { AppComponent } from './app.component';
import { AuthService } from './auth/auth.service';

vi.mock('@capacitor/splash-screen', () => ({
  SplashScreen: { hide: vi.fn().mockResolvedValue(undefined) },
}));

describe('AppComponent', () => {
  const ready = vi.fn().mockResolvedValue(undefined);

  beforeEach(async () => {
    vi.clearAllMocks();
    await TestBed.configureTestingModule({
      declarations: [AppComponent],
      schemas: [CUSTOM_ELEMENTS_SCHEMA],
      providers: [
        provideRouter([]),
        { provide: AuthService, useValue: { userIsAuthenticated: of(false) } },
        { provide: Platform, useValue: { ready } },
      ],
    }).compileComponents();
  });

  it('should create the app', () => {
    expect(TestBed.createComponent(AppComponent).componentInstance).toBeTruthy();
  });

  it('hides the native splash screen when the platform is ready', async () => {
    const available = vi.spyOn(Capacitor, 'isPluginAvailable').mockReturnValue(true);
    try {
      TestBed.createComponent(AppComponent);
      expect(ready).toHaveBeenCalled();
      await Promise.resolve();
      expect(SplashScreen.hide).toHaveBeenCalled();
    } finally {
      available.mockRestore();
    }
  });
});
