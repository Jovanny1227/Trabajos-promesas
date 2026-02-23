interface Post {
  userId: number;
  id: number;
  title: string;
  body: string;
}

async function get98Posts() {
  try {
    const totalNecesario = 98;
    const porPagina = 10;

    const paginas = Math.ceil(totalNecesario / porPagina);

    const requests = [];

    for (let i = 1; i <= paginas; i++) {
      requests.push(
        fetch(`https://jsonplaceholder.typicode.com/posts?_page=${i}&_limit=${porPagina}`)
      );
    }

    const responses = await Promise.all(requests);
    const data = await Promise.all(
      responses.map(res => res.json())
    );

    const allPosts: Post[] = data.flat();

    const postsFinales = allPosts.slice(9, totalNecesario);

    console.log("Cantidad final:", postsFinales.length);
    console.log(postsFinales);

  } catch (error) {
    console.error("Error:", error);
  }
}

get98Posts();
