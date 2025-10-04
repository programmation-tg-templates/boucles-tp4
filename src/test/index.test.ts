// Tests unitaires écrits par l'enseignant. Ne modifiez pas ce fichier.

import {diviseurs} from '../index';

describe('Les diviseurs de', () => {
    test('10 sont 2 et 5', () => {
        expect(diviseurs(10)).toEqual('2\n5\n');
    });

    test('12 sont 2, 3, 4 et 6', () => {
        expect(diviseurs(12)).toEqual('2\n3\n4\n6\n');
    });

    test('15 sont 3, et 5', () => {
        expect(diviseurs(15)).toEqual('3\n5\n');
    });

    test('7 n\'existent pas car il est premier', () => {
        expect(diviseurs(7)).toEqual('');
    });

    test('110 sont 2, 5, 10, 11, 22 et 55', () => {
        expect(diviseurs(110)).toEqual('2\n5\n10\n11\n22\n55\n');
    });
});
