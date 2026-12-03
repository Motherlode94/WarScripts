public class Jump : MonoBehaviour {
public float jumpSpeed=8;
private Rigidbody2D rb;
void Awake(){rb=GetComponent<Rigidbody2D>();} void Update(){if(rb==null)return;
if(Input.GetButtonDown("Jump") && Rigidbody.IsGrounded())rb.velocity=new Vector2(rb.velocity.x,jumpSpeed);}
}
