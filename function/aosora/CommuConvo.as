//CommuConvo v1.0.0 (Aosora-00)
//Written by Zichqec https://ukagaka.zichqec.com/
//If your ghost already has OnTranslate and OnCommunicate, then these events will need to be integrated into what you have.
//For places that you may want to customize, run a search for //CUSTOMIZE:
//Please refer to the guide for details on how this is to be written.

function OnTranslate
{
	InCommuConvo = 0;
	if (Shiori.Reference[1] == "communicate") InCommuConvo = 1;
	
	local talkstr = Shiori.Reference[0];
	
	local CommuTag = "\e:commuconvo>";
	if (talkstr.Contains("{CommuTag}"))
	{
		local CommuPause = "\w8\w8";
		local split = talkstr.Split("{CommuTag}",1);
		talkstr = split[0] + CommuPause + CommuTag + split[1];
	}
	
	return talkstr;
}

function OnCommunicate
{
	local talkstring = Shiori.Reference[1];
	
	local output = "";
	if (InCommuConvo) output += "\C\n\n";
	
	if (talkstring.Contains(":commuconvo>"))
	{
		local target = Shiori.Reference[0];
		target = target.Replace(" ","_");
		
		//CUSTOMIZE: Define exceptions here - for when a sakura name has unacceptable characters. You can automate this if you like, such as above where spaces are replaced with underscores.
		if (target == "UnusableName!!") target = "UsableName";
		
		local info = talkstring.Split(":commuconvo>")[1].ToString();
		info = info.Split("{(1).ToAscii}")[0].ToString();
		info = info.Split("\e")[0].ToString();
		info = info.Split(":");
		
		local tag = info[0].ToString();
		if (info.length == 1) info.Add(0); //If there's no index, this must be the conversation start, so add an index.
		local sharedindex = info[1].ToNumber() + 1;
		local localindex = (sharedindex / 2).Floor();
		if (sharedindex % 2 == 0) localindex--; //If it's an even number, this ghost started the convo. Shift the local index back to accomodate.
		
		//CUSTOMIZE: This line is where you can change the function name formatting
		local funcname = Reflection.Get("Commu@{target}@{tag}@{localindex}");
		if (!funcname.IsNull())
		{
			Shiori.ResponseReference.Add("{target}");
			
			local args = [""];
			for (local i = 2; i < Shiori.Reference.length; i++)
			{
				//For compatibility reasons, the received references and sent references are misaligned in the SHIORI/3.0 specifications
				Shiori.ResponseReference.Add(Shiori.Reference[i]);
				args.Add(Shiori.Reference[i]);
			}
			
			output += funcname(args);
			output += "\e:commuconvo>{tag}:{sharedindex}{(1).ToAscii}";
		}
	}
	
	//You can put other communication responses below this point
	
	return output;
}