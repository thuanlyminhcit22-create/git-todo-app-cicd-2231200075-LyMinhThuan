const { TodoService } = require('../../js/model');
const { Controller } = require('../../js/controller');

const mockView = {
    update: jest.fn(),
    bindAddTodo: jest.fn(),
    bindToggleTodo: jest.fn(),
    bindRemoveTodo: jest.fn(),
};

describe('Controller-Service Integration Tests', () => {
    let service;
    let controller;

    beforeEach(() => {
        service = new TodoService();
        service.todos = [];

        controller = new Controller(service, mockView);
    });

    test('handleAddTodo should add todo to model', () => {
        controller.handleAddTodo("New Task");

        expect(service.todos.length).toBe(1);

        expect(service.todos[0].text).toBe("New Task");
    });

    test('handleRemoveTodo should remove todo from model', () => {
        service.addTodo("Task");

        const id = service.todos[0].id;

        controller.handleRemoveTodo(id);

        expect(service.todos.length).toBe(0);
    });
});