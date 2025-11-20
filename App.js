import React, { useState } from 'react';
import { View, Text, TextInput, Pressable, StyleSheet } from 'react-native';

export default function App() {
  const [val1, setVal1] = useState('');
  const [val2, setVal2] = useState('');
  const [op, setOp] = useState(null);
  const [resultat, setResultat] = useState(null);

  const calculer = () => {
    const n1 = parseFloat(val1);
    const n2 = parseFloat(val2);

    if (isNaN(n1) || isNaN(n2)) {
      setResultat("Veuillez entrer des nombres valides.");
      return;
    }

    if (!op) {
      setResultat("Veuillez choisir une opération.");
      return;
    }

    let res = 0;

    if (op === '+') res = n1 + n2;
    else if (op === '-') res = n1 - n2;
    else if (op === '*') res = n1 * n2;

    setResultat(`Résultat : ${res}`);
  };

  const clear = () => {
    setVal1('');
    setVal2('');
    setOp(null);
    setResultat(null);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>TP Calculatrice</Text>

      {/* CHAMP 1 */}
      <TextInput
        style={styles.input}
        placeholder="Entrez la valeur 1"
        keyboardType="numeric"
        value={val1}
        onChangeText={setVal1}
      />

      {/* CHAMP 2 */}
      <TextInput
        style={styles.input}
        placeholder="Entrez la valeur 2"
        keyboardType="numeric"
        value={val2}
        onChangeText={setVal2}
      />

      {/* BOUTONS OPERATEURS */}
      <View style={styles.opContainer}>
        <Pressable
          style={[styles.opButton, op === '+' && styles.selected]}
          onPress={() => setOp('+')}
        >
          <Text style={styles.opText}>+</Text>
        </Pressable>

        <Pressable
          style={[styles.opButton, op === '-' && styles.selected]}
          onPress={() => setOp('-')}
        >
          <Text style={styles.opText}>-</Text>
        </Pressable>

        <Pressable
          style={[styles.opButton, op === '*' && styles.selected]}
          onPress={() => setOp('*')}
        >
          <Text style={styles.opText}>*</Text>
        </Pressable>
      </View>

      {/* BOUTON CALCULER */}
      <Pressable style={styles.calcButton} onPress={calculer}>
        <Text style={styles.calcText}>Calculer</Text>
      </Pressable>

      {/* AFFICHAGE RÉSULTAT */}
      {resultat && (
        <Text style={styles.result}>{resultat}</Text>
      )}

      {/* BOUTON CLEAR */}
      <Pressable style={styles.clearButton} onPress={clear}>
        <Text style={styles.clearText}>Clear</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 25,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: "#f2f2f2"
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 25,
  },
  input: {
    width: '90%',
    borderWidth: 1,
    borderColor: '#aaa',
    padding: 10,
    borderRadius: 8,
    marginBottom: 10,
    backgroundColor: 'white'
  },
  opContainer: {
    flexDirection: 'row',
    marginVertical: 15,
  },
  opButton: {
    padding: 15,
    marginHorizontal: 10,
    backgroundColor: '#ddd',
    borderRadius: 8,
  },
  selected: {
    backgroundColor: '#4c8bf5'
  },
  opText: {
    fontSize: 22,
    color: 'black',
    fontWeight: 'bold'
  },
  calcButton: {
    backgroundColor: '#28a745',
    padding: 12,
    borderRadius: 8,
    width: '70%',
    alignItems: 'center',
    marginTop: 10
  },
  calcText: {
    color: 'white',
    fontSize: 18
  },
  result: {
    marginTop: 20,
    fontSize: 20,
    fontWeight: 'bold'
  },
  clearButton: {
    marginTop: 20,
    backgroundColor: '#d9534f',
    padding: 12,
    borderRadius: 8,
    width: '50%',
    alignItems: 'center'
  },
  clearText: {
    color: 'white',
    fontSize: 16
  }
});
