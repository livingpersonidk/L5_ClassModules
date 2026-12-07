export class Homework {
    #subject;
    #maxScore;
    #isSubmitted;

    constructor(subject = "Без предмета", maxScore = 10, isSubmitted = false) {
        this.#subject = subject;
        this.#maxScore = maxScore;
        this.#isSubmitted = isSubmitted;
    }

    get subject() {
        return this.#subject;
    }
    set subject(value) {
        this.#subject = value;
    }

    get maxScore() {
        return this.#maxScore;
    }
    set maxScore(value) {
        this.#maxScore = value;
    }

    get isSubmitted() {
        return this.#isSubmitted;
    }
    set isSubmitted(value) {
        this.#isSubmitted = value;
    }
    #markAsSubmitted() {
        this.#isSubmitted = true;
    }

    show() {
        console.log("Предмет:", this.#subject);
        console.log("Макс. балл:", this.#maxScore);
        console.log("Сдано:", this.#isSubmitted);
    }

    delete() {
        this.#subject = null;
        this.#maxScore = null;
        this.#isSubmitted = null;
    }

    copy() {
        return this;
    }

    static clone(homework) {
        return new Homework(homework.subject, homework.maxScore, homework.isSubmitted);
    }
}
