# Posel smrti · Kronika remasteru

[Otevřít Kroniku](https://panucitelcz.github.io/posel-smrti-c286ce6b/)

Fanouškovský remaster hry od týmů Future Games a Unknown Identity. Procházejte všech šest kapitol, srovnejte původní lokace s novými a přehrajte si ukázky pohybu postav. Galerie obsahuje i závěr příběhu.

Každá lokace, postava, položka inventáře a ukázka má vlastní stránku s odkazem ke sdílení. Šipkami ← a → listujete ve vybraných záznamech. Přes odkaz zpět nebo klávesu Esc se vrátíte k výběru. V [Novinkách](https://panucitelcz.github.io/posel-smrti-c286ce6b/#novinky) najdete u každé změny obrázek ze hry nebo z příslušné ukázky.

## Testovací vydání 15.3.11 RC1

- **Nová hra → Hrát od začátku** spustí úvod a první kapitolu. Volba **Výběr kapitoly pro testování** umožní přímý start kterékoliv z šesti kapitol.
- [Henry ve skleníku](https://panucitelcz.github.io/posel-smrti-c286ce6b/#lokace?detail=I-10a8&prehrat=movie) se při oslovení otáčí od květináče k Samuelovi. Po rozloučení se vrací ke stolu.
- Na Macu a ve Windows při instalaci **Jen pro mě** můžete využít přímou aktualizaci z hlavní nabídky. Volbou **Aktualizovat nyní** stáhnete jen změněné soubory. Hra je ověří, zazálohuje pozice i nastavení a restartuje se. Pokud při spuštění selže nová verze, obnoví se předchozí. **Později** odloží nabídku do dalšího spuštění. Hra funguje i offline.

Při přechodu z verze 15.3.10 RC1 nebo starší je potřeba jednou stáhnout nový instalátor a spustit novou kopii hry. Přímá aktualizace vyžaduje podepsaný rozdílový balíček pro vaši verzi a systém. Pokud chybí nebo je hra nainstalovaná pro všechny uživatele Windows, stáhněte si nový instalátor z webu.

[Instalace pro macOS a Windows](https://panucitelcz.github.io/posel-smrti-c286ce6b/#stahnout) obsahuje všech šest kapitol s českým dabingem. Doporučujeme alespoň 16 GB volného místa. Instalační program kontroluje otisky SHA-256 jednotlivých balíčků. Každý instalátor vybere 14 balíčků pro daný systém. Při pokračování po přerušení vyberte stejný typ instalace a cílovou složku.

| Systém | Instalátor | Herní data ke stažení | Hra po instalaci |
|---|---:|---:|---:|
| macOS | 8,3 MB | 11,59 GB | 11,77 GB |
| Windows | 11,6 MB | 11,22 GB | 11,39 GB |

V detailu lokace zvolte **Plná kvalita** nebo **Celá obrazovka**. Každý z 389 záběrů má k dispozici plný snímek, 283 z nich má šířku 8 192 bodů. Pro zobrazení 1 : 1 stiskněte příslušné tlačítko a výřez posuňte myší nebo prstem. Šipka do kruhu přizpůsobí celý záběr oknu. Velké obrázky se stahují až na vyžádání.

Přehrávač ukazuje rozlišení aktuálního videa. Tlačítkem **Plná kvalita** můžete přepínat mezi dvěma velikostmi souboru u 226 ukázek. Ostatní mají jediný dostupný aktuální záznam. Všechna videa mají zvuk. V 75 ukázkách uslyšíte i český dabing. U samostatných gest jsme vybrali odpovídající repliku postavy.

### Instalace krok za krokem

Po kliknutí na **Stáhnout** v [Kronice](https://panucitelcz.github.io/posel-smrti-c286ce6b/#stahnout) se pod tlačítky otevře názorný návod. Můžete si ho projít i předem přes **Instalace krok za krokem**. Ukázky znázorňují, co najdete ve svém počítači. Nic v něm samy nemění.

První krok slouží ke kontrole balíčku. Klikněte na **Vybrat soubor ke kontrole** a vyberte právě stažený ZIP nebo EXE. Prohlížeč porovná SHA-256 souboru s vydáním přímo na zařízení. Soubor ani výsledek se nikam neodesílá. Pokud se liší, nepokračujte. Ani shoda nenahrazuje ověření bezpečnosti programu.

### Instalace ve Windows

Po ověření souboru spusťte `PoselSmrti-Setup-Windows-x64.exe` a vyberte, kdo bude hru používat.

- **Jen pro mě** doporučujeme pro běžnou instalaci. Nepotřebujete oprávnění správce a další aktualizace můžete instalovat přímo z herního menu.
- **Pro všechny uživatele** nainstaluje hru do složky `Program Files` po potvrzení správcem. Při aktualizaci stáhněte nový instalátor, v průvodci zvolte stejnou možnost a znovu potvrďte instalaci jako správce.

V obou případech si můžete nechat vytvořit zástupce na ploše i v nabídce Start. Nový průvodce instaluje stejnou verzi hry **15.3.11 RC1**. Pokud ji už máte, kvůli průvodci ji nemusíte instalovat znovu.

### První spuštění na Macu

**Instalace na vlastní riziko.** Apple neověřil instalátor ani hru. Mac může první spuštění zablokovat.

**1. Ověřte stažený ZIP.** Můžete použít kontrolu přímo v Kronice nebo následující ruční postup. Než rozbalíte `PoselSmrti-Setup-macOS-arm64.zip`, porovnejte jeho kontrolní součet SHA-256 s údajem u [instalátoru pro Mac](https://panucitelcz.github.io/posel-smrti-c286ce6b/#stahnout). Máte-li ZIP ve složce Stažené soubory, můžete v Terminálu použít tento příkaz.

```sh
shasum -a 256 ~/Downloads/PoselSmrti-Setup-macOS-arm64.zip
```

U verze 15.3.11 RC1 musí před názvem souboru vyjít `08554d27e08ab7a1eb2c70d2b2e6debb66638b41d4b2f8d3a5544dbb759e7121`. Pokud se liší byť jediný znak, nepokračujte. Shoda potvrzuje, že máte stejný soubor jako na webu. Sama o sobě nezaručuje bezpečnost aplikace.

**Prohlížeč ZIP rozbalil a smazal?** Aplikaci zatím neotevírejte. V [Safari → Nastavení → Obecné](https://support.apple.com/cs-cz/guide/safari/ibrw1072/mac) zrušte zaškrtnutí volby „Bezpečné soubory po stažení otvírat“ nebo použijte prohlížeč, který ZIP ponechá. Stáhněte ZIP znovu a po kontrole použijte jen instalátor z ověřeného archivu.

**2. Zkontrolujte hlášku macOS.** Pokud zdroji důvěřujete a součet souhlasí, rozbalte ZIP a otevřete **PoselSmrti-Setup**. Může se zobrazit toto upozornění.

> **Soubor PoselSmrti-Setup nebyl otevřen**
>
> Společnosti Apple se nepodařilo ověřit, že soubor PoselSmrti-Setup neobsahuje malware, který by mohl poškodit váš Mac nebo narušit vaše soukromí.

V tomto případě Apple nemohl aplikaci ověřit. **Pokud Mac zjistí malware, ohlásí poškozený soubor nebo varuje, že aplikace poškodí počítač, aplikaci neotevírejte ani nepovolujte výjimku.**

**3. Rozhodněte o výjimce pro tuto aplikaci.** U výše uvedené hlášky klikněte na **Hotovo**. V nabídce Apple otevřete **Nastavení systému → Soukromí a zabezpečení**. Dole u názvu **PoselSmrti-Setup** klikněte na **Přesto otevřít**. Tlačítkem **Otevřít** potvrďte výjimku jen tehdy, pokud zdroji důvěřujete. [Návod podpory Apple](https://support.apple.com/cs-cz/102445)

Výjimka platí jen pro instalátor. Pokud Mac při prvním spuštění neověří ani samotnou hru, zkontrolujte její název a původ a rozhodněte o ní zvlášť.

## Tvůrci a poděkování

Hlavním tvůrcem fanouškovského remasteru je Mgr. Petr Breit. Děkuji týmům Future Games a Unknown Identity za původního Posla smrti. Vážím si práce studia Experience na novém dílu [Posel smrti: Pouto krve](https://poselsmrti.cz/).

Písmo EB Garamond a ikony Lucide používáme podle [licence písma](catalog/EB-Garamond-LICENSE.txt) a [licence ikon](catalog/Lucide-LICENSE.txt). Práva k původní hře náleží příslušným držitelům. Jde o nezávislý projekt.
