import { GradedHomework } from './GradedHomework.js';

const homeworks = [
    new GradedHomework("JavaScript", 10, true, 9),
    new GradedHomework("Тестирование ПО", 100, false, 0)
];

for (let i = 0; i < homeworks.length; i++) {
    homeworks[i].show();
}
