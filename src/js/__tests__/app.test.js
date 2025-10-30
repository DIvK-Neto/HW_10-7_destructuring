import { extractSpecialAttacks } from '../app.js';

describe('extractSpecialAttacks', () => {
  test('Extracts attacks with complete information', () => {
    const character = {
      name: 'Лучник',
      special: [
        {
          id: 8,
          name: 'Двойной выстрел',
          icon: 'http://...',
          description: 'Двойной выстрел наносит двойной урон',
        },
        {
          id: 9,
          name: 'Нокаутирующий удар',
          icon: 'http://...',
        },
      ],
    };

    const expectedResult = [
      {
        id: 8,
        name: 'Двойной выстрел',
        icon: 'http://...',
        description: 'Двойной выстрел наносит двойной урон',
      },
      {
        id: 9,
        name: 'Нокаутирующий удар',
        icon: 'http://...',
        description: 'Описание недоступно',
      },
    ];

    expect(extractSpecialAttacks(character)).toEqual(expectedResult);
  });

  test('Handles characters without special abilities', () => {
    const character = {
      name: 'Лучник',
      type: 'Bowman',
      health: 50,
      level: 3,
      attack: 40,
      defence: 10,
    };

    expect(extractSpecialAttacks(character)).toEqual([]);
  });

  test('Handles multiple special abilities with missing descriptions', () => {
    const character = {
      name: 'Лучник',
      special: [
        {
          id: 8,
          name: 'Двойной выстрел',
          icon: 'http://...',
          description: 'Двойной выстрел наносит двойной урон',
        },
        {
          id: 9,
          name: 'Нокаутирующий удар',
          icon: 'http://...',
        },
        {
          id: 10,
          name: 'Быстрое уклонение',
          icon: 'http://...',
        },
      ],
    };

    const expectedResult = [
      {
        id: 8,
        name: 'Двойной выстрел',
        icon: 'http://...',
        description: 'Двойной выстрел наносит двойной урон',
      },
      {
        id: 9,
        name: 'Нокаутирующий удар',
        icon: 'http://...',
        description: 'Описание недоступно',
      },
      {
        id: 10,
        name: 'Быстрое уклонение',
        icon: 'http://...',
        description: 'Описание недоступно',
      },
    ];

    expect(extractSpecialAttacks(character)).toEqual(expectedResult);
  });
});