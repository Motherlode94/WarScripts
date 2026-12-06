public class HealthEvents : MonoBehaviour {
public int maxHealth=100;
public int health=100;
void Start(){health=maxHealth;Events.On("damage","Damage");Events.On("heal","Heal");}
public void Damage(int amount){if(amount>0)health=Mathf.Max(0,health-amount);if(health==0)Events.Emit("health.empty");}
public void Heal(int amount){if(amount>0)health=Mathf.Min(maxHealth,health+amount);}
}
