import { Homework } from './Homework.js';

export class GradedHomework extends Homework {
    #grade;

    constructor(subject = "Без предмета", maxScore = 10, isSubmitted = true, grade = 0) {
        super(subject, maxScore, isSubmitted);
        this.#grade = grade;
    }

    get grade() {
        return this.#grade;
    }
    set grade(value) {
        this.#grade = value;
    }

    show() {
        super.show();
        console.log("Оценка:", this.#grade);
    }

    delete() {
        super.delete();
        this.#grade = null;
    }

    copy() {
        return this;
    }

    static clone(gradedHomework) {
        return new GradedHomework(
            gradedHomework.subject,
            gradedHomework.maxScore,
            gradedHomework.isSubmitted,
            gradedHomework.grade
        );
    }
}
