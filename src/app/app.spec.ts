import { TestBed } from '@angular/core/testing';
import { App } from './app';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should render the task form', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h1')?.textContent).toContain('Ежедневные задачи');
    expect(compiled.querySelector('#task-title')).toBeTruthy();
  });

  it('should add a trimmed task and clear the input', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const input = fixture.nativeElement.querySelector('#task-title') as HTMLInputElement;
    input.value = '  Купить молоко  ';
    input.dispatchEvent(new Event('input'));
    await fixture.whenStable();

    const form = fixture.nativeElement.querySelector('form') as HTMLFormElement;
    form.dispatchEvent(new Event('submit'));
    await fixture.whenStable();

    const tasks = fixture.nativeElement.querySelectorAll('.task-list li');
    expect(tasks).toHaveLength(1);
    expect(tasks[0].textContent).toContain('Купить молоко');
    expect(input.value).toBe('');
  });

  it('should not add an empty task', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const input = fixture.nativeElement.querySelector('#task-title') as HTMLInputElement;
    input.value = '   ';
    input.dispatchEvent(new Event('input'));
    await fixture.whenStable();

    const form = fixture.nativeElement.querySelector('form') as HTMLFormElement;
    form.dispatchEvent(new Event('submit'));
    await fixture.whenStable();

    expect(fixture.nativeElement.querySelectorAll('.task-list li')).toHaveLength(0);
    expect(fixture.nativeElement.querySelector('.task-list__empty')?.textContent).toContain(
      'Задач пока нет',
    );
  });
});
