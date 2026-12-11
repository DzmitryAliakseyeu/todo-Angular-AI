import { TestBed } from '@angular/core/testing';
import { TaskForm } from './task-form';

describe('TaskForm', () => {
  it('emits a trimmed title and clears the input', async () => {
    const fixture = TestBed.createComponent(TaskForm);
    fixture.componentRef.setInput('inputId', 'new-task');
    const titles: string[] = [];
    fixture.componentInstance.taskAdded.subscribe((title) => titles.push(title));
    await fixture.whenStable();

    const input = fixture.nativeElement.querySelector('input') as HTMLInputElement;
    input.value = '  Купить молоко  ';
    input.dispatchEvent(new Event('input'));
    fixture.nativeElement.querySelector('form').dispatchEvent(new Event('submit'));
    await fixture.whenStable();

    expect(titles).toEqual(['Купить молоко']);
    expect(input.value).toBe('');
    expect(fixture.nativeElement.querySelector('label').htmlFor).toBe('new-task');
  });

  it('shows an accessible error for blank input and clears it after a valid submission', async () => {
    const fixture = TestBed.createComponent(TaskForm);
    fixture.componentRef.setInput('inputId', 'another-task');
    const titles: string[] = [];
    fixture.componentInstance.taskAdded.subscribe((title) => titles.push(title));
    await fixture.whenStable();

    const input = fixture.nativeElement.querySelector('input') as HTMLInputElement;
    const form = fixture.nativeElement.querySelector('form') as HTMLFormElement;
    input.value = '   ';
    input.dispatchEvent(new Event('input'));
    form.dispatchEvent(new Event('submit'));
    await fixture.whenStable();

    expect(titles).toEqual([]);
    expect(input.getAttribute('aria-invalid')).toBe('true');
    expect(input.getAttribute('aria-describedby')).toBe('another-task-error');
    expect(fixture.nativeElement.querySelector('[role="alert"]')?.textContent).toContain(
      'Введите название задачи',
    );

    input.value = 'Задача';
    input.dispatchEvent(new Event('input'));
    form.dispatchEvent(new Event('submit'));
    await fixture.whenStable();

    expect(titles).toEqual(['Задача']);
    expect(input.hasAttribute('aria-invalid')).toBe(false);
    expect(fixture.nativeElement.querySelector('[role="alert"]')).toBeNull();
  });
});
