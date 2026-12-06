public class Orientation : MonoBehaviour {
private SpriteRenderer sprite;
void Awake(){sprite=GetComponent<SpriteRenderer>();} void Update(){if(sprite==null)return;
float h=Input.GetAxisRaw("Horizontal");
if(h>0)sprite.flipX=false;
if(h<0)sprite.flipX=true;}
}
