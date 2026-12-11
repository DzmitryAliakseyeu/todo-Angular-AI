import { TestBed } from '@angular/core/testing';
import { TaskList } from './task-list';

describe('TaskList', () => {
  it('updates from the empty state to the provided tasks', async () => {
    const fixture = TestBed.createComponent(TaskList);
    fixture.componentRef.setInput('tasks', []);
    await fixture.whenStable();
    expect(fixture.nativeElement.querySelector('.task-list__empty')?.textContent).toContain(
      'Задач пока нет',
    );

    fixture.componentRef.setInput('tasks', [
      { id: 1, title: 'Одинаковая задача' },
      { id: 2, title: 'Одинаковая задача' },
    ]);
    await fixture.whenStable();

    const items = fixture.nativeElement.querySelectorAll('li') as NodeListOf<HTMLLIElement>;
    expect(Array.from(items, (item) => item.textContent?.trim())).toEqual([
      'Одинаковая задача',
      'Одинаковая задача',
    ]);
    expect(fixture.nativeElement.querySelector('.task-list__empty')).toBeNull();
  });
});
