import './Article.css';
function Article(props)
{
    return(
        <article>
        {/* <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Dicta voluptates distinctio officiis qui eos cumque pariatur sequi ab! Nostrum quis officia reiciendis provident et officiis laudantium quaerat soluta itaque? Laboriosam?
        </p>
        <p>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Numquam perferendis, inventore eaque molestias nemo vitae, temporibus consequatur deserunt dolor repellendus molestiae quis eveniet aut veniam nobis, doloremque minima? Voluptas, maiores!
        </p> */}
        <h2>{props.title}</h2>
        <p>{props.content}</p>
      </article>
    )
}
export default Article;