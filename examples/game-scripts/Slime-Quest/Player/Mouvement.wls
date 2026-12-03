public class Mouvement : MonoBehaviour {
public float speed = 5;
public float sprintSpeed = 8;
private Rigidbody2D rb;
void Awake(){rb=GetComponent<Rigidbody2D>();} void Update(){if(rb==null)return;
float h=Input.GetAxisRaw("Horizontal");
float s=speed;
if(Input.GetKey(KeyCode.LeftShift))s=sprintSpeed;
rb.velocity=new Vector2(h*s,rb.velocity.y);}
}
