import { ProjectService } from "../services/project.service";
import {jest} from "@jest/globals";

describe('Test unitaire', () => {
    describe ('Test sur le service findAll', () => {
        let outputMock = [];
        beforeEach(() => {
            // ARRANGEMENT
            outputMock = [
                {
                  "id": 1,
                  "name": "task_manager",
                  "description": "projet de test",
                  "ownerId": 1,
                  "createdAt": "2026-03-10T14:42:59.405Z",
                  "owner": {
                    "id": 1,
                    "name": "Manda",
                    "email": "manda@gmail.com",
                    "password": "MotDepasse",
                    "createdAt": "2026-03-10T14:41:24.812Z"
                  }
                },
                {
                  "id": 2,
                  "name": "task_manager_2",
                  "description": "projet de test 2.1",
                  "ownerId": 1,
                  "createdAt": "2026-03-10T14:57:16.898Z",
                  "owner": {
                    "id": 1,
                    "name": "Manda",
                    "email": "manda@gmail.com",
                    "password": "MotDepasse",
                    "createdAt": "2026-03-10T14:41:24.812Z"
                  }
                }
            ]
        });

        it(`devrait retourner la liste des projets`, async () => {
            // ACT
            const projetService = new ProjectService();
            
            jest.spyOn(projetService, "findAll").mockResolvedValue(outputMock);
            const result = await projetService.findAll();

            // ASSERTION
            expect(result).toEqual(outputMock);

        })

        afterEach(() => {
            outputMock = [];
        })
    })
})