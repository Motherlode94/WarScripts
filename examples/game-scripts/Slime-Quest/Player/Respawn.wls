public class Respawn : MonoBehaviour {
public float deathY=-20;
private Vector3 spawn;
private Rigidbody2D rb;
void Start(){spawn=transform.position;rb=GetComponent<Rigidbody2D>();} void Update(){if(transform.position.y<deathY){transform.position=spawn;if(rb!=null)rb.velocity=new Vector2(0,0);}}
}
