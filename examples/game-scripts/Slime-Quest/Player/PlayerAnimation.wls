public class PlayerAnimation : MonoBehaviour {
private Rigidbody2D rb;
private Animator anim;
void Awake(){rb=GetComponent<Rigidbody2D>();anim=GetComponent<Animator>();} void Update(){if(rb==null || anim==null)return;
anim.SetFloat("Speed",Mathf.Abs(rb.velocity.x));
anim.SetFloat("VerticalSpeed",rb.velocity.y);
anim.SetBool("Grounded",Rigidbody.IsGrounded());}
}
