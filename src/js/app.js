export function extractSpecialAttacks(character) {
    const { special = [] } = character; // защита от отсутствия поля special
    return special.map(({ id, name, icon, description = 'Описание недоступно' }) => ({
        id,
        name,
        icon,
        description,
    }));
}