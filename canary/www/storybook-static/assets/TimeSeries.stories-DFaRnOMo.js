import{R as e}from"./iframe-Dtstr-80.js";import{t as m}from"./Time-CZh6Vidc.js";import{X as s}from"./XAxis-ePFflmOH.js";import{R as h}from"./zIndexSlice-6t19l3O7.js";import{C as g}from"./ComposedChart-COnLSSkc.js";import{L as x}from"./Line-CzLqr1zP.js";import{t as T,s as A,a as C,b as E,c as M,d as b,e as w,f as D,g as r}from"./diverging-DjXyNMUD.js";import{T as V}from"./Tooltip-D0FNeCtd.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DLzaOmTV.js";import"./get-DkFe6FfX.js";import"./CartesianAxis-DEUIQN9k.js";import"./tags-1ets24TJ.js";import"./redux-toolkit.esm-DcerfFMj.js";import"./index-ReaZJzKQ.js";import"./index-S0Dd73Vq.js";import"./Layer-P5rBMK5b.js";import"./Text-Dr_RJQYI.js";import"./ZIndexLayer-C5c0Gd4n.js";import"./Label-dLbq9oCo.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-B9T3PHfo.js";import"./types-D9WK_DAL.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-hxLjCcbF.js";import"./index-DEZfrj28.js";import"./index-CIZ-IzIX.js";import"./axisSelectors-LdBcHd7H.js";import"./RechartsWrapper-DJWez_sn.js";import"./index-BBCRquAF.js";import"./fillDefinitions-CwNTYEqD.js";import"./CartesianChart-V9VN35Tn.js";import"./chartDataContext-G9Yhb2yM.js";import"./CategoricalChart-gxg7tXFd.js";import"./getMaxDotSize-BhsVFSA4.js";import"./dataEntryStyles-b4iZ7St_.js";import"./Curve-Cp5XXTh3.js";import"./step-Cj9h8vp9.js";import"./path-BBMZd4YL.js";import"./useAnimationId-7mHISXLp.js";import"./ActivePoints-B2VDOnVH.js";import"./Dot-DGuJvu16.js";import"./Symbols-yNhzOiyp.js";import"./symbol-CekQlalB.js";import"./activeStyles-D-rfIvGW.js";import"./ErrorBarContext-DZnHff1Z.js";import"./SetGraphicalItem-DT7pWxSn.js";import"./ActiveShapeUtils-B09yLCHZ.js";import"./useEffectiveDataKey-BUJAcF4z.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-Cikcu-FL.js";import"./Rectangle-yjiSSTKQ.js";import"./util-Dxo8gN5i.js";import"./Sector-CeHNr11K.js";const Ht={component:s},S={render:t=>e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,domain:["auto","auto"]}),e.createElement(x,{dataKey:"y"}))),args:{data:m}},i={...S,parameters:{controls:{include:["type","scale","domain","data"]}},argTypes:{scale:{options:[void 0,"auto","ordinal","time","point","linear"],control:{type:"radio"}},type:{options:[void 0,"category","number"],control:{type:"radio"}}}},k=r(".%L"),O=r(":%S"),K=r("%I:%M"),R=r("%I %p"),F=r("%a %d"),L=r("%b %d"),W=r("%B"),X=r("%Y");function B(t){return A(t)<t?k(t):C(t)<t?O(t):E(t)<t?K(t):M(t)<t?R(t):b(t)<t?w(t)<t?F(t):L(t):D(t)<t?W(t):X(t)}const a={...S,render:t=>{const p=t.data.map(o=>o.x).map(o=>o.valueOf()),n=T().domain([Math.min(...p),Math.max(...p)]).nice(),v={domain:n.domain().map(o=>o.valueOf()),scale:n,type:"number",ticks:n.ticks(5).map(o=>o.valueOf()),tickFormatter:B};return e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,...v}),e.createElement(x,{dataKey:"y"}),e.createElement(V,null)))},parameters:{controls:{include:["data"]}}},It=["DefaultBehaviour","WithD3Scale"];var c,l,u;i.parameters={...i.parameters,docs:{...(c=i.parameters)==null?void 0:c.docs,source:{originalSource:`{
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
