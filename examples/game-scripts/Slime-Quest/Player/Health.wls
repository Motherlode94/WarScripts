public class Health : MonoBehaviour {
public int maxHealth=3;
public int health=3;
void Start(){health=maxHealth;} public void Damage(int amount){if(amount>0)health=Mathf.Max(0,health-amount);
if(health==0)gameObject.SetActive(false);} public void Heal(int amount){if(amount>0)health=Mathf.Min(maxHealth,health+amount);}
}
