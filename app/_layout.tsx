import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  ScrollView
} from "react-native";

export default function App() {
  return (
    <View style={styles.container}>
      
      <ScrollView contentContainerStyle={styles.scrollContent}>

        <Image
          source={require("../assets/logo.png")}
          style={styles.logo}
        />

        {/* MENU */}
        <View style={styles.menu}>
          {["Início", "TV", "Filmes", "Kids"].map((item, index) => (
            <TouchableOpacity key={index} style={styles.button}>
              <Text style={styles.menuItem}>{item}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* CONTEÚDO */}
        <View style={styles.content}>

          <Image
            source={require("../assets/movies/american hustle.png")}
            style={styles.destaque}
          />

          <Text style={styles.title}>Novidades →</Text>

          <View style={styles.cards}>
            <View style={styles.card}>
              <Image
                source={require("../assets/movies/american hustle.png")}
                style={styles.filme}
              />
              <Text style={styles.texto}>American Hustle</Text>
            </View>

            <View style={styles.card}>
              <Image
                source={require("../assets/movies/american hustle.png")}
                style={styles.filme}
              />
              <Text style={styles.texto}>The Wheel of Time</Text>
            </View>
          </View>

          <Text style={styles.title}>Continuar Assistindo</Text>

          <View style={styles.cards}>
            <View style={styles.card}>
              <Image
                source={require("../assets/movies/american hustle.png")}
                style={styles.filme}
              />
              <Text style={styles.texto}>Cavaleiro das Trevas</Text>
            </View>

            <View style={styles.card}>
              <Image
                source={require("../assets/movies/american hustle.png")}
                style={styles.filme}
              />
              <Text style={styles.texto}>American Hustle</Text>
            </View>
          </View>

        </View>

        {/* FOOTER */}
        <View style={styles.footer}>
          <Image
            source={require("../assets/perfil.png")}
            style={styles.perfil}
          />
          <Text style={styles.texto}>User01</Text>
        </View>

      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#232f3e",
  },

  scrollContent: {
    paddingBottom: 20,
    backgroundColor: "#232f3e",
  },

  logo: {
    alignSelf: "center",
    width: 190,
    height: 70,
    marginTop: 20
  },

  menu: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginVertical: 10,
  },

  menuItem: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },

  button: {
    paddingVertical: 10,
    paddingHorizontal: 15,
  },

  content: {
    paddingHorizontal: 10,
  },

  destaque: {
    width: "100%",
    height: 200,
    resizeMode: "cover",
    borderRadius: 10,
    marginBottom: 15,
  },

  title: {
    fontSize: 22,
    fontWeight: "bold",
    marginVertical: 10,
    color: "#fff",
  },

  cards: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },

  card: {
    width: "48%",
    marginBottom: 15,
  },

  filme: {
    width: "100%",
    height: 100,
    borderRadius: 8,
    marginBottom: 5,
  },

  texto: {
    color: "#fff",
    fontSize: 14,
  },

  footer: {
    alignItems: "center",
    marginTop: 10,
  },

  perfil: {
    width: 70,
    height: 70,
    borderRadius: 40,
  },
});