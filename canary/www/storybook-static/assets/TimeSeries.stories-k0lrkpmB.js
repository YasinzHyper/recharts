import{R as e}from"./iframe-C1M3DCUp.js";import{t as m}from"./Time-CZh6Vidc.js";import{X as s}from"./XAxis-W7UEM7nQ.js";import{R as h}from"./zIndexSlice-Dh3qJ-Fy.js";import{C as g}from"./ComposedChart-CqYj5W7J.js";import{L as x}from"./Line-BRYh1pxk.js";import{t as T,s as A,a as C,b as E,c as M,d as b,e as w,f as D,g as r}from"./diverging-DjXyNMUD.js";import{T as V}from"./Tooltip-Xd0GqwQQ.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CXhOJQBw.js";import"./get-DkFe6FfX.js";import"./CartesianAxis-FUcYPZdL.js";import"./tags-1ets24TJ.js";import"./redux-toolkit.esm-Gw4ZY02_.js";import"./index-DunHibtu.js";import"./index-DPzEfhsu.js";import"./Layer-CeM8ROam.js";import"./Text-DP6bUmoK.js";import"./ZIndexLayer-DgXcg1Os.js";import"./Label-Cw43wTuR.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-CB7tIuhW.js";import"./types-CSjZeOj5.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-B09cDpLa.js";import"./index-CrD9Lev1.js";import"./index-DuahfwJu.js";import"./axisSelectors-DciNnxXW.js";import"./RechartsWrapper-Br3nbNVu.js";import"./index-BUHiDChN.js";import"./fillDefinitions-Dwu1s7bA.js";import"./CartesianChart-VpbZ_LA7.js";import"./chartDataContext-yA50ly0e.js";import"./CategoricalChart-DRY0Mivt.js";import"./useIsDotOffScreen-D2Otvpf1.js";import"./dataEntryStyles-D_8upPt9.js";import"./Curve-Fofv6efD.js";import"./step-fUubwOZ-.js";import"./path-BBMZd4YL.js";import"./useAnimationId-DdDyYYJA.js";import"./ActivePoints-CSXDq_u7.js";import"./Dot-xQENrO1S.js";import"./Symbols-CjO4mD6q.js";import"./symbol-1N9ooxLi.js";import"./activeStyles-Du5Wpy77.js";import"./ErrorBarContext-WUrL8CCH.js";import"./SetGraphicalItem-C_8I7qwQ.js";import"./ActiveShapeUtils-BJHqEmR9.js";import"./useEffectiveDataKey-CGESXvj9.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-DhZg52aj.js";import"./Rectangle-MNhjiten.js";import"./util-Dxo8gN5i.js";import"./Sector-DnMPFqn5.js";const Ht={component:s},S={render:t=>e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,domain:["auto","auto"]}),e.createElement(x,{dataKey:"y"}))),args:{data:m}},i={...S,parameters:{controls:{include:["type","scale","domain","data"]}},argTypes:{scale:{options:[void 0,"auto","ordinal","time","point","linear"],control:{type:"radio"}},type:{options:[void 0,"category","number"],control:{type:"radio"}}}},k=r(".%L"),O=r(":%S"),K=r("%I:%M"),R=r("%I %p"),F=r("%a %d"),L=r("%b %d"),W=r("%B"),X=r("%Y");function B(t){return A(t)<t?k(t):C(t)<t?O(t):E(t)<t?K(t):M(t)<t?R(t):b(t)<t?w(t)<t?F(t):L(t):D(t)<t?W(t):X(t)}const a={...S,render:t=>{const p=t.data.map(o=>o.x).map(o=>o.valueOf()),n=T().domain([Math.min(...p),Math.max(...p)]).nice(),v={domain:n.domain().map(o=>o.valueOf()),scale:n,type:"number",ticks:n.ticks(5).map(o=>o.valueOf()),tickFormatter:B};return e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,...v}),e.createElement(x,{dataKey:"y"}),e.createElement(V,null)))},parameters:{controls:{include:["data"]}}},It=["DefaultBehaviour","WithD3Scale"];var c,l,u;i.parameters={...i.parameters,docs:{...(c=i.parameters)==null?void 0:c.docs,source:{originalSource:`{
  ...StoryTemplate,
  parameters: {
    controls: {
      include: ['type', 'scale', 'domain', 'data']
    }
  },
  argTypes: {
    scale: {
      options: [undefined, 'auto', 'ordinal', 'time', 'point', 'linear'],
      control: {
        type: 'radio'
      }
    },
    type: {
      options: [undefined, 'category', 'number'],
      control: {
        type: 'radio'
      }
    }
  }
}`,...(u=(l=i.parameters)==null?void 0:l.docs)==null?void 0:u.source}}};var d,f,y;a.parameters={...a.parameters,docs:{...(d=a.parameters)==null?void 0:d.docs,source:{originalSource:`{
  ...StoryTemplate,
  render: (args: Args) => {
    const timeValues = args.data.map(row => row.x);
    // The d3 scaleTime domain requires numeric values
    const numericValues = timeValues.map(time => time.valueOf());
    // With .nice() we extend the domain nicely.
    const timeScale = scaleTime().domain([Math.min(...numericValues), Math.max(...numericValues)]).nice();
    const xAxisArgs: XAxisProps = {
      domain: timeScale.domain().map(date => date.valueOf()),
      // @ts-expect-error we need to wrap the d3 scales in unified interface
      scale: timeScale,
      type: 'number',
      ticks: timeScale.ticks(5).map(date => date.valueOf()),
      tickFormatter: multiFormat
    };
    return <ResponsiveContainer width="100%" height={400}>
        <ComposedChart data={timeData} margin={{
        top: 20,
        right: 20,
        bottom: 20,
        left: 20
      }}>
          <XAxis dataKey="x" {...args} {...xAxisArgs} />
          <Line dataKey="y" />
          <Tooltip />
        </ComposedChart>
      </ResponsiveContainer>;
  },
  parameters: {
    controls: {
      include: ['data']
    }
  }
}`,...(y=(f=a.parameters)==null?void 0:f.docs)==null?void 0:y.source}}};export{i as DefaultBehaviour,a as WithD3Scale,It as __namedExportsOrder,Ht as default};
