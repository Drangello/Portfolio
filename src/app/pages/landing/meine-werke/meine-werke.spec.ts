import { TestBed } from '@angular/core/testing';
import { provideTranslateService } from '@ngx-translate/core';
import { MeineWerke } from './meine-werke';

describe('Project card motion', () => {
  const original = window.IntersectionObserver;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [MeineWerke],
      providers: [provideTranslateService()],
    });
  });
  afterEach(() => { window.IntersectionObserver = original; });

  for (const reduced of [false, true]) {
    it('keeps all five cards visible ' + (reduced ? 'with reduced motion' : 'without an observer'), async () => {
      const media = window.matchMedia('all');
      spyOn(window, 'matchMedia').and.returnValue({ ...media, matches: !reduced } as MediaQueryList);
      if (!reduced) Object.defineProperty(window, 'IntersectionObserver', { value: undefined, writable: true, configurable: true });
      const fixture = TestBed.createComponent(MeineWerke);
      fixture.detectChanges();
      await fixture.whenStable();
      const cards = (fixture.nativeElement as HTMLElement).querySelectorAll('.project');
      expect(cards.length).toBe(5);
      cards.forEach(card => {
        expect(getComputedStyle(card).opacity).toBe('1');
        expect(card.classList.contains('project-enter')).toBeFalse();
      });
    });
  }
});
