import { TestBed } from '@angular/core/testing';
import { TaskList } from './task-list';

describe('TaskList', () => {
  it('updates from the empty state to the provided tasks', async () => {
    const fixture = TestBed.createComponent(TaskList);
    fixture.componentRef.setInput('tasks', []);
    await fixture.whenStable();
    expect(fixture.nativeElement.querySelector('.task-list__empty')?.textContent).toContain(
      'No tasks yet',
    );

    fixture.componentRef.setInput('tasks', [
      { id: 1, title: 'Одинаковая задача' },
      { id: 2, title: 'Одинаковая задача' },
    ]);
    await fixture.whenStable();

    const items = fixture.nativeElement.querySelectorAll('li span') as NodeListOf<HTMLSpanElement>;
    expect(Array.from(items, (item) => item.textContent?.trim())).toEqual([
      'Одинаковая задача',
      'Одинаковая задача',
    ]);
    expect(fixture.nativeElement.querySelector('.task-list__empty')).toBeNull();
  });

  it('emits the ID of the selected task without changing its input', async () => {
    const fixture = TestBed.createComponent(TaskList);
    const tasks = [
      { id: 1, title: 'Same task' },
      { id: 2, title: 'Same task' },
    ];
    fixture.componentRef.setInput('tasks', tasks);
    const deletedIds: number[] = [];
    fixture.componentInstance.taskDeleted.subscribe((id) => deletedIds.push(id));
    await fixture.whenStable();

    const buttons = fixture.nativeElement.querySelectorAll('li button') as NodeListOf<HTMLButtonElement>;
    expect(buttons[1].getAttribute('aria-label')).toBe('Delete Same task');
    buttons[1].click();
    await fixture.whenStable();

    expect(deletedIds).toEqual([2]);
    expect(fixture.nativeElement.querySelectorAll('li')).toHaveLength(2);
    expect(tasks).toHaveLength(2);
  });
});
